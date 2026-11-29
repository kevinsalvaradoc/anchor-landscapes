import { NextResponse } from "next/server";
import { cacheLife, cacheTag } from "next/cache";
import { getProjects, getServicePages, getServices, getTowns } from "@/lib/cms";
import { CMS_TAG } from "@/payload/hooks";

/** Every real public path, for proxy.ts to answer unknown slugs with a true 404. */
async function knownPaths() {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  const [services, pages, towns, projects] = await Promise.all([getServices(), getServicePages(), getTowns(), getProjects()]);
  return [
    "/",
    "/services",
    "/projects",
    "/process",
    "/about",
    "/service-areas",
    "/request-consultation",
    "/request-consultation/thank-you",
    "/privacy-policy",
    ...services.map((s) => s.href),
    ...pages.map((p) => `/${p.category}/${p.slug}`),
    ...towns.map((t) => `/service-areas/${t.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
  ];
}

export async function GET() {
  return NextResponse.json(await knownPaths());
}
