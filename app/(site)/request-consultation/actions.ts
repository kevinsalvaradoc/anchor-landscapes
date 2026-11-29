"use server";

import { redirect } from "next/navigation";
import { leadSchema, serviceOptionsFrom, type FieldErrors } from "@/lib/leads/fields";
import { getServices, getTowns } from "@/lib/cms";
import { saveLead } from "@/lib/leads/save";
import { sendLeadEmails } from "@/lib/leads/email";

export type ConsultationState = { errors: FieldErrors } | null;

async function verifyTurnstile(token: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured yet; honeypot and timing still apply
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
  });
  const data = (await res.json()) as { success: boolean };
  return data.success;
}

export async function submitConsultation(_prev: ConsultationState, formData: FormData): Promise<ConsultationState> {
  // Spam checks: hidden honeypot field, and a form filled in under 3 seconds.
  const startedAt = Number(formData.get("startedAt"));
  if (formData.get("website") || (startedAt && Date.now() - startedAt < 3000)) {
    redirect("/request-consultation/thank-you");
  }
  if (!(await verifyTurnstile(formData.get("cf-turnstile-response") as string | null))) {
    return { errors: { form: "Please complete the spam check and send again." } };
  }

  const parsed = leadSchema.safeParse({
    services: formData.getAll("services"),
    description: formData.get("description"),
    budget: formData.get("budget") ?? undefined,
    timeline: formData.get("timeline") ?? undefined,
    address: formData.get("address"),
    town: formData.get("town") ?? undefined,
    zip: formData.get("zip"),
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    source: formData.get("source") ?? undefined,
    photoUrls: formData.getAll("photoUrls"),
    landingPage: formData.get("landingPage") ?? undefined,
    utm: formData.get("utm") ?? undefined,
  });

  if (!parsed.success) {
    const errors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof FieldErrors;
      errors[key] ??= issue.message;
    }
    return { errors };
  }

  const lead = parsed.data;
  // Services and towns are editable in the CMS: check against the current lists.
  const [services, towns] = await Promise.all([getServices(), getTowns()]);
  const allowed = new Set(serviceOptionsFrom(services));
  if (lead.services.some((s) => !allowed.has(s))) return { errors: { services: "Choose services from the list." } };
  if (lead.town !== "Other" && !towns.some((t) => t.name === lead.town)) return { errors: { town: "Choose the town." } };

  let savedId: string | null = null;
  try {
    savedId = await saveLead(lead);
  } catch (e) {
    console.error("[lead] save failed", e);
  }

  try {
    await sendLeadEmails(lead, savedId);
  } catch (e) {
    console.error("[lead] email failed", e);
    if (!savedId) {
      return { errors: { form: "We could not send your request. Please call us at (773) 312-5445 so it is not lost." } };
    }
  }

  redirect("/request-consultation/thank-you");
}
