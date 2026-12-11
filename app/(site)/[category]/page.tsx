import type { Metadata } from "next";
import { describe, pageMeta, businessId, jsonLd } from "@/lib/seo";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { BenefitsSection, OptionsSection, ProcessSection, RelatedAndTowns } from "@/components/page/service-sections";
import { FaqSection } from "@/components/home/towns-and-faq";
import { RowLink } from "@/components/kit/row-link";
import { Fade, SplitReveal } from "@/components/motion/reveal";
import { site } from "@/lib/content/site";
import { getCategoryDetail, getHome, getServices, getTowns } from "@/lib/cms";

// Every known slug is prerendered; only unknown slugs (404s) block.
export const instant = false;

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ category: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[category]">): Promise<Metadata> {
  const { category } = await params;
  const s = (await getServices()).find((x) => x.slug === category);
  if (!s) return {};
  return pageMeta({ title: `${s.title}, North Shore IL | Anchor Landscapes`, description: describe(s.summary), path: s.href });
}

export default async function CategoryPage({ params }: PageProps<"/[category]">) {
  const { category } = await params;
  const [services, d, towns, home] = await Promise.all([getServices(), getCategoryDetail(category), getTowns(), getHome()]);
  const s = services.find((x) => x.slug === category);
  if (!s || !d) notFound();

  const others = services.filter((x) => x.slug !== s.slug).map((x) => ({ title: x.title, href: x.href }));

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Services", href: "/services" },
          { label: s.title, href: s.href },
        ]}
        title={s.title}
        summary={s.summary}
        photo={s.photo}
      />
      <BenefitsSection lead={d.intro[0]} more={d.intro.slice(1)} benefits={d.benefits} />

      {s.subServices.length > 0 && (
        <section aria-labelledby="sub-heading" className="mx-auto max-w-[1440px] px-4 pb-24 md:px-8 md:pb-32">
          <SplitReveal id="sub-heading" className="display mb-10 max-w-[18ch] text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.04]">
            {`${s.title} services`}
          </SplitReveal>
          <Fade as="ul" group className="border-t border-line">
            {s.subServices.map((x) => (
              <li key={x.href} className="border-b border-line">
                <RowLink href={x.href} title={x.title} />
              </li>
            ))}
          </Fade>
        </section>
      )}

      <OptionsSection scopeHeading="What's included" scopeItems={d.included} />

      {d.considerations.length > 0 && (
        <section aria-labelledby="planned-heading" className="mx-auto max-w-[1440px] px-4 pt-24 md:px-8 md:pt-32">
          <SplitReveal id="planned-heading" className="display mb-12 max-w-[20ch] text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.04]">
            Planned for North Shore yards.
          </SplitReveal>
          <Fade as="ul" group className={`grid gap-10 md:gap-12 ${d.considerations.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
            {d.considerations.map((c) => (
              <li key={c.title} className="flex flex-col gap-3 border-t border-line pt-6">
                <h3 className="font-heading text-[1.6rem] leading-tight font-medium text-heading">{c.title}</h3>
                <p className="max-w-[40ch] text-[15px] leading-relaxed text-dim">{c.body}</p>
              </li>
            ))}
          </Fade>
        </section>
      )}

      <ProcessSection steps={home.process} />
      <FaqSection faqs={d.faqs} heading={`${s.title} questions.`} />
      <RelatedAndTowns related={others} relatedHeading="Other services" towns={towns} townsHeading={`${s.title} across the North Shore.`} />
      <CtaBand />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.summary,
          url: `${site.url}${s.href}`,
          provider: { "@id": businessId },
          areaServed: towns.map((t) => ({ "@type": "City", name: `${t.name}, IL` })),
        })}
      />
    </>
  );
}
