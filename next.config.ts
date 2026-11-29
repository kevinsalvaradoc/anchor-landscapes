import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Two root layouts ((site) and (payload)) need a global 404 document
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // 85 for large photos (hero, page headers); 75 everywhere else
    qualities: [75, 85],
    // Photos uploaded in /admin are stored in Vercel Blob
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
