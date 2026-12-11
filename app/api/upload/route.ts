import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { privatePhotosToken } from "@/lib/leads/photos";

/** Issues short-lived upload tokens for consultation photos (images only, 10 MB each). */
export async function POST(request: Request) {
  const token = privatePhotosToken() ?? process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "Photo upload is not available right now." }, { status: 501 });
  }
  // Token requests: a form allows 8 photos, so 30 per 10 minutes per connection is generous.
  if (!rateLimit(`upload:${await clientIp()}`, 30, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many uploads. Please try again later." }, { status: 429 });
  }
  try {
    const body = (await request.json()) as HandleUploadBody;
    const result = await handleUpload({
      body,
      request,
      token,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.startsWith("consultations/")) throw new Error("Invalid upload path.");
        return {
          allowedContentTypes: ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"],
          maximumSizeInBytes: 10 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
      onUploadCompleted: async () => {},
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error("[upload] rejected", error);
    return NextResponse.json({ error: "This photo could not be uploaded." }, { status: 400 });
  }
}
