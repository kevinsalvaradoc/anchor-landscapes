/**
 * Loads the site's current content (lib/content) into Payload, so the admin
 * starts with every page already filled in. Safe to re-run: existing records
 * (matched by slug) are left alone.
 *   bun run content:seed
 */
import { getPayload } from "payload";
import config from "@payload-config";
import { hero, homeFaqs, homeIntro, processSteps, services } from "../lib/content/site";
import { categoryDetails, serviceDetails } from "../lib/content/service-pages";
import { townDetails } from "../lib/content/towns";

const payload = await getPayload({ config });

const rows = (xs: string[]) => xs.map((value) => ({ value }));
const paras = (xs: string[]) => xs.map((text) => ({ text }));

async function upsertBySlug<T extends "service-categories" | "service-pages" | "towns">(collection: T, slug: string, data: Record<string, unknown>) {
  const existing = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1 });
  if (existing.docs[0]) return existing.docs[0];
  return payload.create({ collection, data: data as never });
}

// Categories
const catIds: Record<string, number | string> = {};
for (const [i, c] of services.entries()) {
  const d = categoryDetails[c.slug];
  const doc = await upsertBySlug("service-categories", c.slug, {
    title: c.title,
    slug: c.slug,
    code: c.code,
    order: i + 1,
    summary: c.summary,
    intro: paras(d.intro),
    included: d.included,
    considerations: d.considerations,
    faqs: d.faqs,
  });
  catIds[c.slug] = doc.id;
}

// Service pages (first pass without "related", which points at other pages)
const pageIds: Record<string, number | string> = {};
for (const s of serviceDetails) {
  const order = services.find((c) => c.slug === s.category)!.subServices.findIndex((x) => x.href.endsWith(`/${s.slug}`)) + 1;
  const doc = await upsertBySlug("service-pages", s.slug, {
    title: s.title,
    slug: s.slug,
    category: catIds[s.category],
    order,
    summary: s.summary,
    intro: paras(s.intro),
    scope: rows(s.scope),
    materials: rows(s.materials),
    costFactors: rows(s.costFactors),
    faqs: s.faqs,
  });
  pageIds[`${s.category}/${s.slug}`] = doc.id;
}
for (const s of serviceDetails) {
  type Rel = { relationTo: "service-pages" | "service-categories"; value: number | string };
  const related: Rel[] = s.related.flatMap((r): Rel[] =>
    r.includes("/")
      ? pageIds[r] ? [{ relationTo: "service-pages", value: pageIds[r] }] : []
      : catIds[r] ? [{ relationTo: "service-categories", value: catIds[r] }] : [],
  );
  await payload.update({ collection: "service-pages", id: pageIds[`${s.category}/${s.slug}`], data: { related } as never });
}

// Towns
for (const t of townDetails) {
  await upsertBySlug("towns", t.slug, {
    name: t.name,
    slug: t.slug,
    county: t.county,
    intro: t.intro,
    notes: rows(t.notes),
    featuredServices: t.featured.map((f) => catIds[f]).filter(Boolean),
  });
}

// Home page (photos stay on the code defaults until real ones are uploaded)
const home = await payload.findGlobal({ slug: "home-page" });
if (!home?.headline) {
  await payload.updateGlobal({
    slug: "home-page",
    data: {
      headline: hero.headline,
      subheadline: hero.sub,
      intro: homeIntro,
      servicesHeading: "What we design and build.",
      processHeading: "How a project runs.",
      processSteps: processSteps,
      faqs: homeFaqs,
    },
  });
}

payload.logger.info(`Seeded ${services.length} categories, ${serviceDetails.length} service pages, ${townDetails.length} towns and the home page.`);
process.exit(0);
