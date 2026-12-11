import type { Metadata } from "next";
import { site } from "@/lib/content/site";

/** Only the real production deployment is indexable (Vercel previews and local builds are not). */
export const isIndexable =
  process.env.SITE_INDEXABLE === "true" ||
  (process.env.SITE_INDEXABLE !== "false" && process.env.VERCEL_ENV === "production");

const OG_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: "Anchor Landscapes: landscape design and build on Chicago's North Shore" };

/**
 * Per-page metadata with canonical URL, Open Graph and Twitter tags.
 * (Next does not merge a page's openGraph with the layout's, so every page
 * builds the full set here.)
 */
export function pageMeta({ title, description, path, noindex = false }: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** JSON-LD safe for inlining in <script>: escapes "<" so CMS text can't close the tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export const businessId = `${site.url}/#business`;

/** Sitewide business entity. Only confirmed facts: no address, ratings or founding year until Kevin confirms them. */
export function businessSchema(towns: { name: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/anchor-logo-horizontal.png`,
    image: `${site.url}/og.jpg`,
    telephone: "+1-773-312-5445",
    email: site.email,
    description: "Landscape design and construction on Chicago's North Shore, with one team managing your project from design to completion.",
    areaServed: towns.map((t) => ({ "@type": "City", name: `${t.name}, IL` })),
  };
}

/** Short summaries make thin meta descriptions: pad them with the brand line, capped at 155 chars. */
export function describe(summary: string) {
  const extra = " One Anchor team from design to completion on Chicago's North Shore.";
  const out = summary.length < 110 ? summary + extra : summary;
  return out.length > 155 ? `${out.slice(0, 152).replace(/\s+\S*$/, "")}...` : out;
}
