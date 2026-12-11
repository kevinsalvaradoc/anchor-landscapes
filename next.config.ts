import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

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
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Old WordPress URLs (anchorlandscapes.com before the redesign). Sources have
  // no trailing slash: Next strips it first. permanent = 308 (treated as 301).
  async redirects() {
    return [
      // Final revisions (10 Dec 2026): deck page renamed and broadened
      { source: "/decks-porches/composite-deck-installation", destination: "/decks-porches/deck-installation", permanent: true },
      { source: "/build", destination: "/landscape-design-build", permanent: true },
      { source: "/maintain", destination: "/services", permanent: true },
      { source: "/snow-ice-management", destination: "https://alvaradosnowremoval.com", permanent: true },
      { source: "/contact-us", destination: "/request-consultation", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/seperate-section", destination: "/", permanent: true },
      { source: "/test", destination: "/", permanent: true },
      { source: "/elementskit_content/:path*", destination: "/", permanent: true },
      { source: "/elementskit-content/:path*", destination: "/", permanent: true },
      // Common guesses for pages the old site never had
      { source: "/home", destination: "/", permanent: true },
      { source: "/contact", destination: "/request-consultation", permanent: true },
      { source: "/blog", destination: "/", permanent: false },
      { source: "/wpr_templates/:path*", destination: "/", permanent: true },
      { source: "/:wp(wp-.*)", destination: "/", permanent: true },
      { source: "/:wp(wp-.*)/:path*", destination: "/", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
    ];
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
