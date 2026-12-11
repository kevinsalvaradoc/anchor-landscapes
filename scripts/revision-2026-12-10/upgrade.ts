/**
 * Final page-by-page revisions (10 Dec 2026): brings content already in
 * Payload up to the new defaults in lib/content.
 *
 * Safe by design: a field is replaced only while it still holds the previous
 * default (old-defaults.json, captured before the copy changed). Anything
 * edited in /admin is left alone and reported.
 *
 *   bunx payload run scripts/revision-2026-12-10/upgrade.ts            (dry run)
 *   bunx payload run scripts/revision-2026-12-10/upgrade.ts -- --apply
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { getPayload } from "payload";
import config from "@payload-config";
import { hero, homeFaqs, homeIntro, processSteps, services, trustPoints, whyAnchor } from "../../lib/content/site";
import { categoryDetails, serviceDetails } from "../../lib/content/service-pages";
import { townDetails } from "../../lib/content/towns";
import { aboutDefaults } from "../../lib/content/about";

const APPLY = process.argv.includes("--apply");
const OLD = JSON.parse(readFileSync(path.join(import.meta.dirname, "old-defaults.json"), "utf8"));
const payload = await getPayload({ config });
const log = (m: string) => payload.logger.info(`[revision] ${m}`);

type Data = Record<string, unknown>;
/** Drop ids and empty values so CMS rows compare equal to plain defaults. */
const norm = (v: unknown): unknown =>
  Array.isArray(v)
    ? v.map(norm)
    : v && typeof v === "object"
      ? Object.fromEntries(
          Object.entries(v as Data)
            .filter(([k, x]) => k !== "id" && x !== null && x !== undefined && x !== "")
            .map(([k, x]) => [k, norm(x)]),
        )
      : v;
const same = (a: unknown, b: unknown) => JSON.stringify(norm(a)) === JSON.stringify(norm(b));

const paras = (xs: string[] = []) => xs.map((text) => ({ text }));
const rows = (xs: string[] = []) => xs.map((value) => ({ value }));

/** For each field: CMS value, old default and new default, all in CMS shape. Returns the fields to write. */
function plan(label: string, doc: Data, fields: Record<string, { old: unknown; next: unknown; older?: unknown[] }>) {
  const data: Data = {};
  const kept: string[] = [];
  for (const [k, { old, next, older = [] }] of Object.entries(fields)) {
    if (same(old, next)) continue;
    if (same(doc[k], next)) continue;
    if (same(doc[k], old) || older.some((x) => same(doc[k], x))) data[k] = next;
    else kept.push(k);
  }
  if (Object.keys(data).length) log(`${label}: update ${Object.keys(data).join(", ")}`);
  if (kept.length) log(`${label}: edited in admin, kept ${kept.join(", ")}`);
  return data;
}

async function write(fn: () => Promise<unknown>) {
  if (APPLY) await fn();
}

/** Even earlier seed wording (5 Dec build) still found in some records. */
const swap = (list: { title: string; body: string }[], title: string, body: string) => list.map((x) => (x.title === title ? { ...x, body } : x));

/* ---------- Categories ---------- */
for (const c of services) {
  const d = categoryDetails[c.slug];
  const o = OLD.categories.find((x: Data) => x.slug === c.slug);
  const { docs } = await payload.find({ collection: "service-categories", where: { slug: { equals: c.slug } }, limit: 1, depth: 0 });
  const doc = docs[0];
  if (!doc || !o) continue;
  const data = plan(`category ${c.slug}`, doc as unknown as Data, {
    summary: { old: o.summary, next: c.summary },
    intro: { old: paras(o.intro), next: paras(d.intro) },
    benefits: { old: o.benefits ?? [], next: d.benefits ?? [] },
    included: { old: o.included, next: d.included, older: [swap(o.included, "Construction", "Base work, hardscape, structures and planting, built in the right order by one crew.")] },
    considerations: { old: o.considerations, next: d.considerations, older: [swap(o.considerations, "Permits", "Many towns require a permit for a deck. We will tell you what applies to yours.")] },
    faqs: { old: o.faqs, next: d.faqs },
  });
  if (Object.keys(data).length) await write(() => payload.update({ collection: "service-categories", id: doc.id, data: data as never, depth: 0 }));
}

/* ---------- Service pages (deck page renamed) ---------- */
const RENAMED: Record<string, string> = { "deck-installation": "composite-deck-installation" };
for (const s of serviceDetails) {
  const oldSlug = RENAMED[s.slug] ?? s.slug;
  const o = OLD.pages.find((x: Data) => x.slug === oldSlug);
  let { docs } = await payload.find({ collection: "service-pages", where: { slug: { equals: s.slug } }, limit: 1, depth: 0 });
  if (!docs[0] && oldSlug !== s.slug) ({ docs } = await payload.find({ collection: "service-pages", where: { slug: { equals: oldSlug } }, limit: 1, depth: 0 }));
  const doc = docs[0];
  if (!doc || !o) continue;
  const data = plan(`page ${s.slug}`, doc as unknown as Data, {
    slug: { old: oldSlug, next: s.slug },
    title: { old: o.title, next: s.title },
    summary: { old: o.summary, next: s.summary },
    intro: { old: paras(o.intro), next: paras(s.intro) },
    benefits: { old: o.benefits ?? [], next: s.benefits ?? [] },
    scope: { old: rows(o.scope), next: rows(s.scope) },
    materials: { old: rows(o.materials), next: rows(s.materials) },
    costFactors: { old: rows(o.costFactors), next: rows(s.costFactors) },
    faqs: { old: o.faqs, next: s.faqs },
  });
  if (Object.keys(data).length) await write(() => payload.update({ collection: "service-pages", id: doc.id, data: data as never, depth: 0 }));
}

/* ---------- Towns ---------- */
for (const t of townDetails) {
  const o = OLD.towns.find((x: Data) => x.slug === t.slug);
  const { docs } = await payload.find({ collection: "towns", where: { slug: { equals: t.slug } }, limit: 1, depth: 0 });
  const doc = docs[0];
  if (!doc || !o) continue;
  const data = plan(`town ${t.slug}`, doc as unknown as Data, {
    intro: { old: o.intro, next: t.intro },
    notes: { old: rows(o.notes), next: rows(t.notes) },
    localContent: { old: o.localContent, next: t.localContent },
    faqs: { old: o.faqs ?? [], next: t.faqs ?? [] },
  });
  if (Object.keys(data).length) await write(() => payload.update({ collection: "towns", id: doc.id, data: data as never, depth: 0 }));
}

/* ---------- Home page ---------- */
{
  const doc = (await payload.findGlobal({ slug: "home-page", depth: 0 })) as unknown as Data;
  const h = OLD.home;
  if (doc?.headline) {
    const data = plan("home", doc, {
      intro: { old: h.intro, next: homeIntro },
      subheadline: { old: h.subheadline, next: hero.sub },
      trustPoints: { old: h.trustPoints, next: trustPoints },
      whyHeading: { old: h.whyHeading, next: whyAnchor.heading },
      whyPoints: { old: h.whyPoints, next: whyAnchor.points },
      processSteps: { old: h.processSteps, next: processSteps },
      faqs: { old: h.faqs, next: homeFaqs },
    });
    if (doc.heroBuilt) log("home: a hero photo is set in admin; the new default hero photo shows only if it is cleared");
    if (Object.keys(data).length) await write(() => payload.updateGlobal({ slug: "home-page", data: data as never, depth: 0 }));
  }
}

/* ---------- About page (new global) ---------- */
{
  const doc = (await payload.findGlobal({ slug: "about-page", depth: 0 })) as unknown as Data;
  if (!doc?.heroHeading) {
    // Photos stay empty in the CMS: the page falls back to the default image until one is uploaded.
    const { story, founderBio, companies, ...all } = aboutDefaults;
    const rest = Object.fromEntries(Object.entries(all).filter(([k]) => k !== "heroPhoto" && k !== "founderPhoto"));
    log("about: fill with Kevin's copy");
    await write(() =>
      payload.updateGlobal({
        slug: "about-page",
        data: { ...rest, story: paras(story), founderBio: paras(founderBio), companies: companies.map(({ name, body }) => ({ name, body })) } as never,
        depth: 0,
      }),
    );
  } else log("about: already filled, left alone");
}

/* ---------- Photos set in admin hide the new default images ---------- */
{
  const { docs } = await payload.find({ collection: "service-categories", limit: 50, depth: 0 });
  const withPhoto = docs.filter((c) => c.photo).map((c) => c.slug);
  if (withPhoto.length) log(`categories with an admin photo (new default photo hidden): ${withPhoto.join(", ")}`);
}

log(APPLY ? "Applied." : "Dry run only. Re-run with -- --apply to write.");
process.exit(0);
