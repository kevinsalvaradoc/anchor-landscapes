import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { FeaturedProjects } from "@/components/home/gated-sections";
import { FaqSection } from "@/components/home/towns-and-faq";
import { Fade, PopGroup, SplitReveal } from "@/components/motion/reveal";
import { site } from "@/lib/content/site";
import { getProjects, getServices, getTown, getTowns } from "@/lib/cms";

// Every known slug is prerendered; only unknown slugs (404s) block.
export const instant = false;

export async function generateStaticParams() {
  return (await getTowns()).map((t) => ({ town: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[town]">): Promise<Metadata> {
  const { town } = await params;
  const t = await getTown(town);
  if (!t) return {};
  return {
    title: `Landscape Design & Build in ${t.name}, IL | ${site.name}`,
    description: t.intro,
    alternates: { canonical: `/service-areas/${t.slug}` },
  };
}

export default async function TownPage({ params }: PageProps<"/service-areas/[town]">) {
  const { town } = await params;
  const [t, services, projects] = await Promise.all([getTown(town), getServices(), getProjects()]);
  if (!t) notFound();

  const featured = t.featured.map((slug) => services.find((s) => s.slug === slug)).filter((s) => s !== undefined);
  const others = services.filter((s) => !t.featured.includes(s.slug));
  const townProjects = projects.filter((p) => p.town === t.name);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Service Areas", href: "/service-areas" },
          { label: t.name, href: `/service-areas/${t.slug}` },
        ]}
        title={`Landscape design and build in ${t.name}.`}
        summary={t.intro}
        photo={featured[0]?.photo}
        facts={[
          { label: "Town", value: `${t.name}, IL` },
          { label: "County", value: t.county },
          { label: "Designed by", value: "Anchor" },
          { label: "Built by", value: "Anchor" },
        ]}
      />

      <section aria-labelledby="local-heading" className="mx-auto grid max-w-[1440px] gap-12 px-4 py-28 md:px-8 md:py-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-24">
        <SplitReveal id="local-heading" className="display max-w-[14ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] text-fg">
          {`What we plan for in ${t.name}.`}
        </SplitReveal>
        <div className="flex flex-col gap-12">
          <Fade as="ul" group className="grid gap-8 sm:grid-cols-2">
            {t.notes.map((n) => (
              <li key={n} className="border-t border-line pt-6 text-lg leading-relaxed text-fg">
                {n}
              </li>
            ))}
          </Fade>
          {t.localContent && (
            <div className="flex max-w-[68ch] flex-col gap-5">
              {t.localContent.split(/\n\s*\n/).map((para) => (
                <p key={para} className="text-lg leading-relaxed text-dim">{para}</p>
              ))}
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="services-heading" className="mx-auto max-w-[1440px] px-4 pb-28 md:px-8 md:pb-36">
        <SplitReveal id="services-heading" className="display mb-12 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] text-fg">
          {`Services in ${t.name}`}
        </SplitReveal>
        <Fade group className="grid gap-8 md:grid-cols-3">
          {featured.map((s) => (
            <Link key={s.slug} href={s.href} className="group flex flex-col gap-5">
              <span className="relative block aspect-[4/5] overflow-hidden bg-surface">
                {s.photo && (
                  <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 768px) 32vw, 100vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-strong)] group-hover:scale-[1.04]" />
                )}
              </span>
              <span className="text-xl font-medium tracking-tight text-fg group-hover:text-accent-fg">{s.title}</span>
              <span className="-mt-2 text-[15px] leading-relaxed text-dim">{s.summary}</span>
            </Link>
          ))}
        </Fade>
        <PopGroup className="mt-12 flex flex-wrap gap-2">
          {others.map((s) => (
            <li key={s.slug}>
              <Link href={s.href} className="inline-flex items-center gap-1.5 border border-line px-4 py-2 text-[15px] text-fg transition-colors hover:border-fg/50">
                {s.title}
                <ArrowUpRight size={14} aria-hidden />
              </Link>
            </li>
          ))}
        </PopGroup>
      </section>

      {townProjects.length > 0 && <FeaturedProjects projects={townProjects} heading={`Projects in ${t.name}`} />}

      <FaqSection
        heading={`Working in ${t.name}.`}
        faqs={[
          { question: `Do you work in ${t.name}?`, answer: `Yes. ${t.name} is one of the North Shore towns we design and build in.` },
          { question: "How do we get started?", answer: "Request a consultation with your address and a few details about the project. We will set up a time to walk the property with you." },
        ]}
      />
      <CtaBand heading={`Planning a project in ${t.name}?`} />
    </>
  );
}
