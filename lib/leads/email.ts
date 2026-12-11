import "server-only";
import { Resend } from "resend";
import { site } from "@/lib/content/site";
import type { Lead } from "./fields";
import { leadPhotoLink } from "./photos";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function teamHtml(lead: Lead, savedId: string | null) {
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Address", `${lead.address}, ${lead.town} ${lead.zip}`],
    ["Services", lead.services.join(", ")],
    ["Budget", lead.budget],
    ["Timeline", lead.timeline],
    ["Heard about us", lead.source ?? ""],
    ["Page", lead.landingPage ?? ""],
  ];
  return `
  <div style="font-family:Arial,sans-serif;color:#0d1623;max-width:640px">
    <h2 style="margin:0 0 16px">New consultation request</h2>
    ${savedId ? "" : '<p style="background:#fde8e8;padding:10px"><strong>Warning:</strong> this request could not be saved to the lead list. Keep this email.</p>'}
    <table style="border-collapse:collapse;width:100%">
      ${rows.filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:8px;border-bottom:1px solid #ddd;color:#555;width:150px">${k}</td><td style="padding:8px;border-bottom:1px solid #ddd">${esc(v)}</td></tr>`).join("")}
    </table>
    <h3 style="margin:24px 0 8px">Project</h3>
    <p style="white-space:pre-wrap;margin:0">${esc(lead.description)}</p>
    ${lead.photoUrls.length ? `<h3 style="margin:24px 0 8px">Photos</h3>${lead.photoUrls.map((u, i) => `<p style="margin:4px 0"><a href="${esc(leadPhotoLink(u))}">Photo ${i + 1}</a></p>`).join("")}` : ""}
  </div>`;
}

function customerHtml(lead: Lead) {
  return `
  <div style="font-family:Arial,sans-serif;color:#0d1623;max-width:560px">
    <p>Hi ${esc(lead.name.split(" ")[0])},</p>
    <p>Thank you for your consultation request. Our team will review your inquiry and contact you to discuss your vision and the next steps.</p>
    <p>You asked about: ${esc(lead.services.join(", "))}.</p>
    <p>If anything changes or you would like to talk sooner, call us at ${site.phone.display} or reply to this email.</p>
    <p>Anchor Landscapes</p>
  </div>`;
}

/** Team notification, then customer confirmation. Throws only if the team email fails. */
export async function sendLeadEmails(lead: Lead, savedId: string | null) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV === "production") throw new Error("RESEND_API_KEY is not set.");
    console.info("[lead] RESEND_API_KEY not set; skipping emails in development.");
    return;
  }
  const resend = new Resend(key);
  const from = process.env.LEAD_FROM_EMAIL ?? `${site.name} <website@anchorlandscapes.com>`;
  const to = process.env.LEAD_TO_EMAIL ?? site.email;

  const team = await resend.emails.send({
    from,
    to,
    replyTo: lead.email,
    subject: `Consultation request: ${lead.name}, ${lead.town} (${lead.services[0]}${lead.services.length > 1 ? " +" : ""})`,
    html: teamHtml(lead, savedId),
  });
  if (team.error) throw new Error(`Team email failed: ${team.error.message}`);

  const customer = await resend.emails.send({
    from,
    to: lead.email,
    replyTo: to,
    subject: "We received your consultation request",
    html: customerHtml(lead),
  });
  if (customer.error) console.error("[lead] customer confirmation failed", customer.error);
}
