import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import config from "@payload-config";
import { CMS_TAG } from "@/payload/hooks";
import {
  hero as defaultHero,
  homeIntro as defaultIntro,
  homeFaqs as defaultFaqs,
  processSteps as defaultProcess,
  trustPoints as defaultTrust,
  whyAnchor as defaultWhy,
  projects as defaultProjects,
  services as defaultServices,
  testimonials as defaultTestimonials,
  type Faq,
  type ProjectSummary,
  type ServiceCategory,
  type SitePhoto,
  type Testimonial,
} from "@/lib/content/site";
import { categoryDetails as defaultCategoryDetails, serviceDetails as defaultServiceDetails, type CategoryDetail, type ServiceDetail } from "@/lib/content/service-pages";
import { townDetails as defaultTowns, type TownDetail } from "@/lib/content/towns";
import { aboutDefaults, type AboutContent } from "@/lib/content/about";

/*
 * Site content. With a database, everything comes from Payload (cached, tag
 * "cms", refreshed when the team saves in /admin). Without one, or while a
 * collection is still empty, the typed defaults in lib/content are used, so
 * the site renders the same before and after the database is connected.
 */

const hasDb = Boolean(process.env.DATABASE_URI || process.env.DATABASE_URL);

async function db() {
  return getPayload({ config });
}

/** Run a CMS read; if the database is unreachable, log it and serve the defaults rather than a 500. */
async function safely<T>(label: string, read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read();
  } catch (e) {
    console.error(`[cms] ${label} failed; serving defaults`, e);
    // Cache the fallback only briefly so real content returns as soon as the database does.
    cacheLife("seconds");
    return fallback;
  }
}

type Media = { url?: string | null; alt?: string | null; width?: number | null; height?: number | null } | number | null | undefined;

function photo(m: Media): SitePhoto | undefined {
  if (!m || typeof m === "number" || !m.url) return undefined;
  return { src: m.url, alt: m.alt ?? "", width: m.width ?? 1600, height: m.height ?? 1200 };
}
const texts = (rows?: { text?: string | null }[] | null) => (rows ?? []).map((r) => r.text ?? "").filter(Boolean);
const values = (rows?: { value?: string | null }[] | null) => (rows ?? []).map((r) => r.value ?? "").filter(Boolean);
const titleBodies = (rows?: { title?: string | null; body?: string | null }[] | null) =>
  (rows ?? []).map((r) => ({ title: r.title ?? "", body: r.body ?? "" }));
const faqs = (rows?: { question?: string | null; answer?: string | null }[] | null): Faq[] =>
  (rows ?? []).map((r) => ({ question: r.question ?? "", answer: r.answer ?? "" }));
const relSlug = (r: unknown) => (r && typeof r === "object" && "slug" in r ? String((r as { slug: string }).slug) : undefined);

/* ---------- Services ---------- */

type CmsServices = { categories: ServiceCategory[]; details: Record<string, CategoryDetail>; pages: ServiceDetail[] };

async function loadServices(): Promise<CmsServices> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  const fallback = { categories: defaultServices, details: defaultCategoryDetails, pages: defaultServiceDetails };
  if (!hasDb) return fallback;

  return safely("services", () => readServices(), fallback);
}

async function readServices(): Promise<CmsServices> {
  const fallback = { categories: defaultServices, details: defaultCategoryDetails, pages: defaultServiceDetails };
  const payload = await db();
  const [cats, pages] = await Promise.all([
    payload.find({ collection: "service-categories", sort: "order", limit: 50, depth: 1 }),
    payload.find({ collection: "service-pages", sort: "order", limit: 200, depth: 1 }),
  ]);
  if (cats.docs.length === 0) return fallback;

  const categories: ServiceCategory[] = cats.docs.map((c) => {
    const subs = pages.docs.filter((p) => relSlug(p.category) === c.slug);
    return {
      code: c.code,
      title: c.title,
      slug: c.slug,
      href: `/${c.slug}`,
      summary: c.summary,
      // Placeholder until a photo is uploaded in /admin
      photo: photo(c.photo) ?? defaultServices.find((d) => d.slug === c.slug)?.photo,
      subServices: subs.map((p) => ({ title: p.title, href: `/${c.slug}/${p.slug}` })),
    };
  });
  const details: Record<string, CategoryDetail> = Object.fromEntries(
    cats.docs.map((c) => [
      c.slug,
      { slug: c.slug, intro: texts(c.intro), benefits: titleBodies(c.benefits), included: titleBodies(c.included), considerations: titleBodies(c.considerations), faqs: faqs(c.faqs) },
    ]),
  );
  const servicePages: ServiceDetail[] = pages.docs.map((p) => ({
    category: relSlug(p.category) ?? "",
    slug: p.slug,
    title: p.title,
    summary: p.summary,
    intro: texts(p.intro),
    benefits: titleBodies(p.benefits),
    scope: values(p.scope),
    materials: values(p.materials),
    costFactors: values(p.costFactors),
    faqs: faqs(p.faqs),
    related: (p.related ?? []).flatMap((r) => {
      const v = r.value;
      if (!v || typeof v !== "object") return [];
      if (r.relationTo === "service-categories") return [v.slug];
      const cat = relSlug((v as { category?: unknown }).category);
      return cat ? [`${cat}/${v.slug}`] : [];
    }),
  }));
  return { categories, details, pages: servicePages };
}

export const getServices = async () => (await loadServices()).categories;
export const getCategoryDetail = async (slug: string) => (await loadServices()).details[slug];
export const getServicePages = async () => (await loadServices()).pages;
export const getServicePage = async (category: string, slug: string) =>
  (await loadServices()).pages.find((p) => p.category === category && p.slug === slug);

/* ---------- Towns ---------- */

export async function getTowns(): Promise<TownDetail[]> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  if (!hasDb) return defaultTowns;
  return safely("towns", readTowns, defaultTowns);
}

async function readTowns(): Promise<TownDetail[]> {
  const { docs } = await (await db()).find({ collection: "towns", sort: "name", limit: 100, depth: 1 });
  if (docs.length === 0) return defaultTowns;
  return docs.map((t) => ({
    name: t.name,
    slug: t.slug,
    county: t.county,
    intro: t.intro,
    notes: values(t.notes),
    localContent: t.localContent ?? undefined,
    faqs: faqs(t.faqs),
    featured: (t.featuredServices ?? []).map(relSlug).filter((s): s is string => Boolean(s)),
  }));
}

export const getTown = async (slug: string) => (await getTowns()).find((t) => t.slug === slug);

/* ---------- Projects and testimonials (data-gated: real entries only) ---------- */

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  if (!hasDb) return defaultTestimonials;
  return safely("testimonials", readTestimonials, defaultTestimonials);
}

async function readTestimonials(): Promise<Testimonial[]> {
  const { docs } = await (await db()).find({ collection: "testimonials", where: { verified: { equals: true } }, limit: 50 });
  return docs.map((t) => ({ quote: t.quote, name: t.name, town: t.town ?? undefined }));
}

export async function getProjects(): Promise<ProjectSummary[]> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  if (!hasDb) return defaultProjects;
  return safely("projects", readProjects, defaultProjects);
}

async function readProjects(): Promise<ProjectSummary[]> {
  const { docs } = await (await db()).find({
    collection: "projects",
    // Published and with the homeowner's consent to publish (client brief).
    where: { and: [{ _status: { equals: "published" } }, { consent: { equals: true } }] },
    sort: "-featured",
    limit: 100,
    depth: 2,
  });
  return docs.flatMap((p) => {
    const after = photo(p.cover);
    if (!after) return [];
    const pairs = (p.pairs ?? []).flatMap((x) => {
      const before = photo(x.before);
      const a = photo(x.after);
      return before && a ? [{ before, after: a, caption: x.caption ?? undefined }] : [];
    });
    const t = p.testimonial && typeof p.testimonial === "object" && p.testimonial.verified ? p.testimonial : null;
    return [
      {
        slug: p.slug,
        title: p.title,
        town: p.town,
        services: (p.services ?? []).map(relSlug).filter((s): s is string => Boolean(s)),
        after,
        before: pairs[0]?.before,
        completed: p.completed ?? undefined,
        duration: p.duration ?? undefined,
        scope: p.scope ?? undefined,
        vision: p.vision ?? undefined,
        approach: p.approach ?? undefined,
        result: p.result ?? undefined,
        investmentRange: p.investmentRange ?? undefined,
        materials: values(p.materials),
        challenges: p.challenges ?? undefined,
        story: texts(p.story),
        plan: photo(p.plan),
        pairs,
        gallery: (p.gallery ?? []).map(photo).filter((x): x is SitePhoto => Boolean(x)),
        featured: Boolean(p.featured),
        testimonial: t ? { quote: t.quote, name: t.name, town: t.town ?? undefined } : undefined,
      },
    ];
  });
}

/* ---------- Home page ---------- */

export type HomeContent = {
  headline: string;
  sub: string;
  intro: string;
  built: SitePhoto;
  servicesHeading: string;
  servicesIntro: string;
  processIntro: string;
  trust: { title: string; body: string }[];
  whyHeading: string;
  why: { title: string; body: string }[];
  processHeading: string;
  process: { title: string; body: string }[];
  faqs: Faq[];
  ctaHeading?: string;
  ctaBody?: string;
};

const defaultHome: HomeContent = {
  headline: defaultHero.headline,
  sub: defaultHero.sub,
  intro: defaultIntro,
  built: defaultHero.built,
  servicesHeading: "Complete outdoor transformations.",
  servicesIntro: "Design, construction and the details that make an outdoor space feel like home.",
  processIntro: "From the first conversation to your final walkthrough.",
  trust: defaultTrust,
  whyHeading: defaultWhy.heading,
  why: defaultWhy.points,
  processHeading: "A clear, collaborative process.",
  // Kevin's closing line, as written in his 7 Dec homepage reference.
  ctaHeading: "Let's create something beautiful.",
  ctaBody: "Every exceptional outdoor space begins with a conversation.",
  process: defaultProcess,
  faqs: defaultFaqs,
};

export async function getHome(): Promise<HomeContent> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  if (!hasDb) return defaultHome;
  return safely("home page", readHome, defaultHome);
}

async function readHome(): Promise<HomeContent> {
  const h = await (await db()).findGlobal({ slug: "home-page", depth: 1 });
  if (!h?.headline) return defaultHome;
  const process = titleBodies(h.processSteps);
  const homeFaqs = faqs(h.faqs);
  return {
    headline: h.headline,
    sub: h.subheadline ?? defaultHome.sub,
    intro: h.intro || defaultHome.intro,
    built: photo(h.heroBuilt) ?? defaultHome.built,
    servicesHeading: h.servicesHeading || defaultHome.servicesHeading,
    servicesIntro: h.servicesIntro || defaultHome.servicesIntro,
    processIntro: h.processIntro || defaultHome.processIntro,
    trust: titleBodies(h.trustPoints).length ? titleBodies(h.trustPoints) : defaultHome.trust,
    whyHeading: h.whyHeading || defaultHome.whyHeading,
    why: titleBodies(h.whyPoints).length ? titleBodies(h.whyPoints) : defaultHome.why,
    processHeading: h.processHeading || defaultHome.processHeading,
    process: process.length ? process : defaultHome.process,
    faqs: homeFaqs.length ? homeFaqs : defaultHome.faqs,
    ctaHeading: h.ctaHeading || defaultHome.ctaHeading,
    ctaBody: h.ctaBody || defaultHome.ctaBody,
  };
}

/* ---------- About page ---------- */

export async function getAbout(): Promise<AboutContent> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  if (!hasDb) return aboutDefaults;
  return safely("about page", readAbout, aboutDefaults);
}

async function readAbout(): Promise<AboutContent> {
  const a = await (await db()).findGlobal({ slug: "about-page", depth: 1 });
  const d = aboutDefaults;
  const story = texts(a?.story);
  const bio = texts(a?.founderBio);
  const timeline = (a?.timeline ?? []).map((t) => ({ period: t.period ?? "", title: t.title ?? "", body: t.body ?? "" }));
  const companies = (a?.companies ?? []).map((c) => ({ name: c.name ?? "", body: c.body ?? "", photo: photo(c.photo) }));
  const standards = titleBodies(a?.standards);
  return {
    heroHeading: a?.heroHeading || d.heroHeading,
    heroIntro: a?.heroIntro || d.heroIntro,
    heroPhoto: photo(a?.heroPhoto) ?? d.heroPhoto,
    storyHeading: a?.storyHeading || d.storyHeading,
    story: story.length ? story : d.story,
    founderName: a?.founderName || d.founderName,
    founderRole: a?.founderRole || d.founderRole,
    founderTagline: a?.founderTagline || d.founderTagline,
    founderBio: bio.length ? bio : d.founderBio,
    founderPhoto: photo(a?.founderPhoto),
    timelineHeading: a?.timelineHeading || d.timelineHeading,
    timeline: timeline.length ? timeline : d.timeline,
    backgroundHeading: a?.backgroundHeading || d.backgroundHeading,
    backgroundIntro: a?.backgroundIntro || d.backgroundIntro,
    companies: companies.length ? companies : d.companies,
    standardsHeading: a?.standardsHeading || d.standardsHeading,
    standards: standards.length ? standards : d.standards,
    philosophy: a?.philosophy || d.philosophy,
    ctaHeading: a?.ctaHeading || d.ctaHeading,
  };
}

/* ---------- Leads ---------- */

export { hasDb };
export async function createLead(data: Record<string, unknown>) {
  const payload = await db();
  const doc = await payload.create({ collection: "leads", data: data as never, overrideAccess: true });
  return String(doc.id);
}
