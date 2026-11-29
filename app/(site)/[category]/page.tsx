import type { Metadata } from "next";
import { describe, pageMeta, businessId, jsonLd } from "@/lib/seo";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { ProcessRail } from "@/components/home/process-rail";
import { FaqSection, Towns } from "@/components/home/towns-and-faq";
import { TextLink } from "@/components/kit/button";
import { RowLink } from "@/components/kit/row-link";
import { Fade, ScrubWords, SplitReveal } from "@/components/motion/reveal";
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
  return pageMeta({ title: `${s.title} | Anchor Landscapes`, description: describe(s.summary), path: s.href });
}

export default async function CategoryPage({ params }: PageProps<"/[category]">) {
  const { category } = await params;
  const [services, d, towns, home] = await Promise.all([getServices(), getCategoryDetail(category), getTowns(), getHome()]);
  const s = services.find((x) => x.slug === category);
  if (!s || !d) notFound();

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
        facts={[
          { label: "Region", value: site.region },
          { label: "Services", value: s.subServices.length ? `${s.subServices.length + 1} pages` : "Design and build" },
        ]}
      />

      <section className="mx-auto grid max-w-[1440px] gap-14 px-4 py-28 md:px-8 md:py-40 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-24">
        <div className="flex flex-col gap-8">
          {d.intro[0] && (
            <ScrubWords className="text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.025em] text-fg">{d.intro[0]}</ScrubWords>
          )}
          {d.intro.slice(1).map((p) => (
            <p key={p} className="max-w-[56ch] text-lg leading-relaxed text-dim">{p}</p>
          ))}
        </div>
        <div>
          <h2 className="mb-6 text-sm font-medium text-dim">What&apos;s included</h2>
          <Fade as="dl" group className="flex flex-col border-t border-line">
            {d.included.map((item) => (
              <div key={item.title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-6">
                <dt className="font-medium text-fg">{item.title}</dt>
                <dd className="text-[15px] leading-relaxed text-dim">{item.body}</dd>
              </div>
            ))}
          </Fade>
        </div>
      </section>

      {s.subServices.length > 0 && (
        <section aria-labelledby="sub-heading" className="mx-auto max-w-[1440px] px-4 pb-28 md:px-8 md:pb-40">
          <SplitReveal id="sub-heading" className="display mb-10 max-w-[18ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] text-fg">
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

      <section aria-labelledby="planned-heading" className="px-3 md:px-4">
        <div className="mx-auto max-w-[1600px] bg-surface px-6 py-20 md:px-14 md:py-24">
          <SplitReveal id="planned-heading" className="display mb-14 max-w-[20ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] text-fg">
            Planned for Chicago yards.
          </SplitReveal>
          <Fade as="ul" group className="grid gap-10 md:grid-cols-3 md:gap-12">
            {d.considerations.map((c) => (
              <li key={c.title} className="flex flex-col gap-3 border-t border-line pt-6">
                <h3 className="text-xl font-medium tracking-tight text-fg">{c.title}</h3>
                <p className="max-w-[40ch] text-[15px] leading-relaxed text-dim">{c.body}</p>
              </li>
            ))}
          </Fade>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="mx-auto max-w-[1440px] px-4 py-28 md:px-8 md:py-40">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SplitReveal id="process-heading" className="display max-w-[18ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] text-fg">
            {`How a ${s.title.toLowerCase()} project runs.`}
          </SplitReveal>
          <TextLink href="/process">Our process in detail</TextLink>
        </div>
        <ProcessRail steps={home.process} />
      </section>

      <Towns towns={towns} heading={`${s.title} across the North Shore.`} />
      <FaqSection faqs={d.faqs} heading={`${s.title} questions.`} />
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
