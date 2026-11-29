import type { MetadataRoute } from "next";
import { site } from "@/lib/content/site";
import { isIndexable } from "@/lib/seo";

/** Production: crawl everything public. Previews and local builds: crawl nothing. */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/request-consultation/thank-you"] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
