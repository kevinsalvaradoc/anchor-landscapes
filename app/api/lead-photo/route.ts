import { get } from "@vercel/blob";
import { getPayload } from "payload";
import config from "@payload-config";
import { isLeadPhotoUrl, privatePhotosToken } from "@/lib/leads/photos";

/** Streams a private consultation photo to a signed-in admin (Payload session). */
export async function GET(request: Request) {
  const u = new URL(request.url).searchParams.get("u") ?? "";
  if (!isLeadPhotoUrl(u)) return new Response("Not found", { status: 404 });

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return Response.redirect(new URL(`/admin/login?redirect=${encodeURIComponent(new URL(request.url).pathname + new URL(request.url).search)}`, request.url), 302);

  try {
    const result = await get(u, { access: "private", token: privatePhotosToken() });
    if (!result || !("stream" in result) || !result.stream) return new Response("Not found", { status: 404 });
    return new Response(result.stream, {
      headers: {
        "Content-Type": result.blob.contentType ?? "application/octet-stream",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("[lead-photo]", error);
    return new Response("Not found", { status: 404 });
  }
}
