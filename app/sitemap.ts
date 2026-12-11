import type { MetadataRoute } from "next";
import { site } from "@/lib/content/site";
import { getProjects, getServicePages, getServices, getTowns } from "@/lib/cms";

/** Every indexable page, built from the CMS so new services, towns and projects appear automatically. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, pages, towns, projects] = await Promise.all([getServices(), getServicePages(), getTowns(), getProjects()]);
  const url = (path: string) => `${site.url}${path}`;
  // "Our Work" joins the sitemap once real projects exist (until then it is an empty holding page).
  const staticRoutes = ["/", "/services", ...(projects.length ? ["/projects"] : []), "/process", "/about", "/service-areas", "/request-consultation", "/privacy-policy"];
  return [
    ...staticRoutes.map((p) => ({ url: url(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: url(s.href), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...pages.map((p) => ({ url: url(`/${p.category}/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...towns.map((t) => ({ url: url(`/service-areas/${t.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...projects.map((p) => ({ url: url(`/projects/${p.slug}`), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
