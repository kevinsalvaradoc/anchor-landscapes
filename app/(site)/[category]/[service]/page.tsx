import type { Metadata } from "next";
import Link from "next/link";
import { describe, pageMeta, jsonLd, businessId } from "@/lib/seo";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page/page-hero";
import { RowLink } from "@/components/kit/row-link";
import { CtaBand } from "@/components/page/cta-band";
import { FaqSection } from "@/components/home/towns-and-faq";
import { Fade, PopGroup, ScrubWords } from "@/components/motion/reveal";
import { site, type ServiceCategory } from "@/lib/content/site";
import type { ServiceDetail } from "@/lib/content/service-pages";
import { getServicePage, getServicePages, getServices, getTowns } from "@/lib/cms";

// Every known slug is prerendered; only unknown slugs (404s) block.
export const instant = false;

export async function generateStaticParams() {
  return (await getServicePages()).map((s) => ({ category: s.category, service: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[category]/[service]">): Promise<Metadata> {
  const { category, service } = await params;
  const s = await getServicePage(category, service);
  if (!s) return {};
  return pageMeta({ title: `${s.title} | Anchor Landscapes`, description: describe(s.summary), path: `/${category}/${service}` });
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
  const [services, pages, towns] = await Promise.all([getServices(), getServicePages(), getTowns()]);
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
        photo={parent.photo}
        facts={[
          { label: "Category", value: parent.title },
          { label: "Region", value: site.region },
        ]}
      />

      <section className="mx-auto grid max-w-[1440px] gap-14 px-4 py-28 md:px-8 md:py-40 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-24">
        <div className="flex flex-col gap-8">
          {s.intro[0] && (
            <ScrubWords className="text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.025em] text-fg">{s.intro[0]}</ScrubWords>
          )}
          {s.intro.slice(1).map((p) => (
            <p key={p} className="max-w-[56ch] text-lg leading-relaxed text-dim">{p}</p>
          ))}
        </div>
        <div>
          <h2 className="mb-6 text-sm font-medium text-dim">How the work is built</h2>
          <Fade as="ol" group className="border-t border-line">
            {s.scope.map((step, i) => (
              <li key={step} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-line py-5">
                <span className="text-sm tabular-nums text-dim">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg text-fg">{step}</span>
              </li>
            ))}
          </Fade>
        </div>
      </section>

      <section className="px-3 md:px-4">
        <div className="mx-auto grid max-w-[1600px] gap-14 bg-surface px-6 py-20 md:grid-cols-2 md:px-14 md:py-24">
          <Fade className="flex flex-col gap-8">
            <h2 className="display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] text-fg">Materials we use</h2>
            <PopGroup className="flex flex-wrap gap-2">
              {s.materials.map((m) => (
                <li key={m} className=" border border-line px-4 py-2 text-[15px] text-fg">
                  {m}
                </li>
              ))}
            </PopGroup>
          </Fade>
          <Fade className="flex flex-col gap-8">
            <h2 className="display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] text-fg">What affects the price</h2>
            <ul className="flex flex-col border-t border-line">
              {s.costFactors.map((c) => (
                <li key={c} className="border-b border-line py-4 text-base text-fg">
                  {c}
                </li>
              ))}
            </ul>
            <p className="max-w-[46ch] text-[15px] leading-relaxed text-dim">
              Every project is priced from its drawing, so the proposal covers exactly what will be built.
            </p>
          </Fade>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mx-auto max-w-[1440px] px-4 pt-28 md:px-8 md:pt-36">
          <h2 id="related-heading" className="mb-6 text-sm font-medium text-dim">Often built together</h2>
          <Fade as="ul" group className="border-t border-line">
            {related.map((r) => (
              <li key={r.href} className="border-b border-line">
                <RowLink href={r.href} title={r.title} />
              </li>
            ))}
          </Fade>
        </section>
      )}

      <section aria-labelledby="towns-heading" className="mx-auto max-w-[1440px] px-4 pt-24 md:px-8">
        <h2 id="towns-heading" className="mb-5 text-sm font-medium text-dim">
          {s.title} is available in
        </h2>
        <PopGroup className="flex flex-wrap gap-2">
          {towns.map((t) => (
            <li key={t.slug}>
              <Link href={`/service-areas/${t.slug}`} className="inline-flex min-h-11 items-center border border-fg/25 px-4 text-[15px] text-fg transition-colors hover:border-fg/70">
                {t.name}
              </Link>
            </li>
          ))}
        </PopGroup>
      </section>

      <FaqSection faqs={s.faqs} heading={`${s.title} questions.`} />
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </>
  );
}
