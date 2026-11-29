"use server";

import { redirect } from "next/navigation";
import { leadSchema, serviceOptionsFrom, type FieldErrors } from "@/lib/leads/fields";
import { saveLead } from "@/lib/leads/save";
import { sendLeadEmails } from "@/lib/leads/email";
import { getServices, getTowns } from "@/lib/cms";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export type ConsultationState = { errors: FieldErrors } | null;

async function verifyTurnstile(token: string | null, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured: honeypot, timing and rate limit still apply
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success: boolean };
    return data.success;
  } catch (e) {
    // Cloudflare unreachable: don't lose a real customer over it.
    console.error("[lead] turnstile check failed", e);
    return true;
  }
}

export async function submitConsultation(_prev: ConsultationState, formData: FormData): Promise<ConsultationState> {
  // Spam: hidden honeypot field, a missing/forged start time, or a form filled in under 3 seconds.
  const startedAt = Number(formData.get("startedAt"));
  const tooFast = !Number.isFinite(startedAt) || startedAt <= 0 || Date.now() - startedAt < 3000;
  if (formData.get("website") || tooFast) redirect("/request-consultation/thank-you");

  const ip = await clientIp();
  if (!rateLimit(`lead:${ip}`, 5, 10 * 60_000)) {
    return { errors: { form: "Too many requests from this connection. Please call us at (773) 312-5445." } };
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

  // Spam check only once the form is otherwise valid, so a typo doesn't burn the token.
  if (!(await verifyTurnstile(formData.get("cf-turnstile-response") as string | null, ip))) {
    return { errors: { form: "Please complete the spam check and send again." } };
  }

  const lead = parsed.data;

  // Services and towns are editable in the CMS: check against the current lists,
  // but never let a CMS hiccup cost us the lead.
  try {
    const [services, towns] = await Promise.all([getServices(), getTowns()]);
    const allowed = new Set(serviceOptionsFrom(services));
    if (lead.services.some((s) => !allowed.has(s))) return { errors: { services: "Choose services from the list." } };
    if (lead.town !== "Other" && !towns.some((t) => t.name === lead.town)) return { errors: { town: "Choose the town." } };
  } catch (e) {
    console.error("[lead] could not load services/towns; skipping list check", e);
  }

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

  // ?ref=lead marks a real submission, so the ads conversion fires only for these.
  redirect("/request-consultation/thank-you?ref=lead");
}
