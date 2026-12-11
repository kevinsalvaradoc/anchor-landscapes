import type { Metadata } from "next";
import { describe, pageMeta, jsonLd, businessId } from "@/lib/seo";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page/page-hero";
import { BenefitsSection, OptionsSection, ProcessSection, RelatedAndTowns } from "@/components/page/service-sections";
import { CtaBand } from "@/components/page/cta-band";
import { FaqSection } from "@/components/home/towns-and-faq";
import type { ServiceCategory } from "@/lib/content/site";
import { deckMaterialPhotos, servicePhotos, type ServiceDetail } from "@/lib/content/service-pages";
import { getHome, getServicePage, getServicePages, getServices, getTowns } from "@/lib/cms";

/** Closing question per service, in the words a homeowner would use. */
const closingHeading: Record<string, string> = {
  "complete-backyard-renovations": "Planning a backyard renovation?",
  "planting-garden-installation": "Planning new planting?",
  "sod-installation": "Ready for a new lawn?",
  "artificial-turf-installation": "Thinking about artificial turf?",
  "grading-leveling": "Need grading or drainage work?",
  "paver-patio-installation": "Planning a new patio?",
  "paver-driveway-installation": "Planning a new driveway?",
  "retaining-wall-installation": "Planning a retaining wall?",
  "walkway-installation": "Planning a new walkway?",
  "concrete-installation-replacement": "Replacing old concrete?",
  "fence-installation": "Planning a new fence?",
  "deck-installation": "Planning a new deck?",
};

// Every known slug is prerendered; only unknown slugs (404s) block.
export const instant = false;

export async function generateStaticParams() {
  return (await getServicePages()).map((s) => ({ category: s.category, service: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[category]/[service]">): Promise<Metadata> {
  const { category, service } = await params;
  const s = await getServicePage(category, service);
  if (!s) return {};
  return pageMeta({ title: `${s.title}, North Shore IL | Anchor Landscapes`, description: describe(s.summary), path: `/${category}/${service}` });
}

/** Resolve "category/slug" or "category" to a link target. */
function relatedLink(ref: string, services: ServiceCategory[], pages: ServiceDetail[]) {
  const [cat, slug] = ref.split("/");
  if (slug) {
    const s = pages.find((p) => p.category === cat && p.slug === slug);
    return s ? { title: s.title, href: `/${cat}/${slug}` } : null;
  }
  const c = services.find((x) => x.slug === cat);
  return c ? { title: c.title, href: c.href } : null;
}

export default async function ServicePage({ params }: PageProps<"/[category]/[service]">) {
  const { category, service } = await params;
  const [services, pages, towns, home] = await Promise.all([getServices(), getServicePages(), getTowns(), getHome()]);
  const s = pages.find((p) => p.category === category && p.slug === service);
  const parent = services.find((x) => x.slug === category);
  if (!s || !parent) notFound();

  const related = s.related.map((r) => relatedLink(r, services, pages)).filter((x): x is { title: string; href: string } => x !== null);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.summary,
    serviceType: parent.title,
    provider: { "@id": businessId },
    areaServed: towns.map((t) => ({ "@type": "City", name: `${t.name}, IL` })),
  };

  // Related services (brief): the hand-picked ones first, then siblings in the same category.
  const siblings = pages
    .filter((p) => p.category === category && p.slug !== service)
    .map((p) => ({ title: p.title, href: `/${p.category}/${p.slug}` }));
  const relatedAll = [...related, ...siblings.filter((x) => !related.some((r) => r.href === x.href))].slice(0, 5);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Services", href: "/services" },
          { label: parent.title, href: parent.href },
          { label: s.title, href: `/${category}/${service}` },
        ]}
        title={s.title}
        summary={s.summary}
        photo={servicePhotos[s.slug] ?? parent.photo}
      />
      {s.slug === "deck-installation" ? (
        <BenefitsSection lead={s.intro[0]} more={s.intro.slice(1)} benefits={s.benefits} eyebrow="Material options" heading="Choose Your Decking Material." photos={deckMaterialPhotos} />
      ) : (
        <BenefitsSection lead={s.intro[0]} more={s.intro.slice(1)} benefits={s.benefits} />
      )}
      <OptionsSection materials={s.materials} scope={s.scope} costFactors={s.costFactors} />
      <ProcessSection steps={home.process} />
      <FaqSection faqs={s.faqs} heading={`${s.title} questions.`} />
      <RelatedAndTowns related={relatedAll} towns={towns} townsHeading={`${s.title} across the North Shore.`} />
      <CtaBand heading={closingHeading[s.slug] ?? "Tell us about your project."} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </>
  );
}
