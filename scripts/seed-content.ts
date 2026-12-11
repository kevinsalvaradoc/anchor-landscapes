/**
 * Loads the site's current content (lib/content) into Payload, so the admin
 * starts with every page already filled in. Safe to re-run: existing records
 * (matched by slug) are left alone.
 *   bun run content:seed
 */
import { getPayload } from "payload";
import config from "@payload-config";
import { services } from "../lib/content/site";
import { categoryDetails, serviceDetails } from "../lib/content/service-pages";
import { townDetails } from "../lib/content/towns";
import { rewordDeep } from "./brief-wording";
import { upgradeHome } from "./home-upgrade";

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
    benefits: d.benefits ?? [],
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
    benefits: s.benefits ?? [],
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

// Towns (local copy and questions are filled in on existing towns that have none yet)
for (const t of townDetails) {
  const doc = await upsertBySlug("towns", t.slug, {
    name: t.name,
    slug: t.slug,
    county: t.county,
    intro: t.intro,
    notes: rows(t.notes),
    localContent: t.localContent,
    faqs: t.faqs ?? [],
    featuredServices: t.featured.map((f) => catIds[f]).filter(Boolean),
  });
  const missing: Record<string, unknown> = {};
  if (!doc.localContent && t.localContent) missing.localContent = t.localContent;
  if (!doc.faqs?.length && t.faqs?.length) missing.faqs = t.faqs;
  if (Object.keys(missing).length) await payload.update({ collection: "towns", id: doc.id, data: missing });
}

// Home page (photos stay on the code defaults until real ones are uploaded)
await upgradeHome(payload);

// Benefits and extra FAQs (client brief): fill in where a record has none yet, or still has
// only the original default questions (nothing edited in /admin is overwritten).
const sameFaqs = (a: { question?: string | null }[] = [], b: { question: string }[]) =>
  a.length < b.length && a.every((x, i) => x.question === b[i]?.question);
{
  const { docs } = await payload.find({ collection: "service-categories", limit: 50, depth: 0 });
  for (const doc of docs) {
    const d = categoryDetails[doc.slug];
    if (!d) continue;
    const data: Record<string, unknown> = {};
    if (!doc.benefits?.length && d.benefits?.length) data.benefits = d.benefits;
    if (sameFaqs(doc.faqs ?? [], d.faqs)) data.faqs = d.faqs;
    if (Object.keys(data).length) await payload.update({ collection: "service-categories", id: doc.id, data: data as never, depth: 0 });
  }
}
{
  const { docs } = await payload.find({ collection: "service-pages", limit: 200, depth: 0 });
  for (const doc of docs) {
    const d = serviceDetails.find((x) => x.slug === doc.slug);
    if (!d) continue;
    const data: Record<string, unknown> = {};
    if (!doc.benefits?.length && d.benefits?.length) data.benefits = d.benefits;
    if (sameFaqs(doc.faqs ?? [], d.faqs)) data.faqs = d.faqs;
    if (Object.keys(data).length) await payload.update({ collection: "service-pages", id: doc.id, data: data as never, depth: 0 });
  }
}

// Retired wording (client brief, 5 Dec 2026): swap exact old phrases in loaded content.
const textFields = ["intro", "localContent", "summary", "faqs", "notes", "included", "considerations", "scope"] as const;
for (const collection of ["service-categories", "service-pages", "towns"] as const) {
  const { docs } = await payload.find({ collection, limit: 200, depth: 0 });
  for (const doc of docs) {
    const data: Record<string, unknown> = {};
    for (const key of textFields) {
      if (!(key in doc)) continue;
      const { value, changed } = rewordDeep((doc as unknown as Record<string, unknown>)[key]);
      if (changed) data[key] = value;
    }
    if (Object.keys(data).length) {
      await payload.update({ collection, id: doc.id, data: data as never, depth: 0 });
      payload.logger.info(`Reworded ${collection}/${(doc as { slug?: string }).slug}: ${Object.keys(data).join(", ")}`);
    }
  }
}
{
  const current = await payload.findGlobal({ slug: "home-page", depth: 0 });
  const faqsR = rewordDeep(current.faqs);
  const trustR = rewordDeep(current.trustPoints);
  const ctaR = { changed: false }; // Kevin restored "Every exceptional outdoor space…" in his 7 Dec reference
  if (faqsR.changed || trustR.changed || ctaR.changed)
    await payload.updateGlobal({
      slug: "home-page",
      data: { ...(faqsR.changed ? { faqs: faqsR.value } : {}), ...(trustR.changed ? { trustPoints: trustR.value } : {}), ...(ctaR.changed ? { ctaBody: "Every project starts with a conversation." } : {}) },
    });
}

payload.logger.info(`Seeded ${services.length} categories, ${serviceDetails.length} service pages, ${townDetails.length} towns and the home page.`);
process.exit(0);
