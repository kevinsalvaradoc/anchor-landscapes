import { site } from "@/lib/content/site";

/*
  Consultation photos (client brief: "private storage", "secure photo access").
  With LEADS_BLOB_READ_WRITE_TOKEN set (a private Vercel Blob store), photos are
  uploaded privately and only signed-in admins can open them, through
  /api/lead-photo. Without it, the public store is used (unguessable URLs).
*/
// Vercel names the variable from the connection prefix ("LEADS" gives LEADS_READ_WRITE_TOKEN).
export const privatePhotosToken = () =>
  process.env.LEADS_BLOB_READ_WRITE_TOKEN || process.env.LEADS_READ_WRITE_TOKEN || undefined;
export const photoAccess = (): "private" | "public" => (privatePhotosToken() ? "private" : "public");

/** True for a consultation photo stored in one of our Blob stores. */
export function isLeadPhotoUrl(u: string) {
  try {
    const url = new URL(u);
    return (
      url.protocol === "https:" &&
      (url.hostname.endsWith(".public.blob.vercel-storage.com") || url.hostname.endsWith(".private.blob.vercel-storage.com")) &&
      url.pathname.startsWith("/consultations/")
    );
  } catch {
    return false;
  }
}

/** Link the team opens: private photos go through the admin-only viewer. */
export const leadPhotoLink = (u: string) =>
  new URL(u).hostname.endsWith(".private.blob.vercel-storage.com") ? `${site.url}/api/lead-photo?u=${encodeURIComponent(u)}` : u;
