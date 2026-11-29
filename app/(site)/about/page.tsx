import { Fade, SplitReveal } from "@/components/motion/reveal";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { leadership, site } from "@/lib/content/site";

export const metadata: Metadata = pageMeta({
  title: "About Us | Anchor Landscapes",
  description: "Anchor Landscapes is a landscape design and build company on Chicago's North Shore: one team from the first drawing to the finished yard.",
  path: "/about",
});

// Placeholder wording until Kevin supplies the company story.
const principles = [
  { title: "One point of contact", body: "The people who draw your plan are the people who build it. You never have to relay a design between companies." },
  { title: "Built from the drawing", body: "Everything is agreed on paper first, so the proposal, the build and the result all match." },
  { title: "What is underneath counts", body: "Base, drainage and footings decide how long outdoor work lasts. We build for Chicago winters." },
  { title: "Straight answers", body: "If something will not work on your site, we tell you before it is drawn, not after it is built." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }]}
        title="A design and build company, not a maintenance crew."
        summary="Anchor Landscapes plans and builds complete outdoor spaces on Chicago's North Shore. One team takes each project from the first drawing to the final walkthrough."
        photo={{ src: "/images/placeholder/design-build.webp", alt: "Curved paved seating area with stone steps set into planting", width: 1600, height: 2400, placeholder: true }}
      />

      <section className="mx-auto grid max-w-[1440px] gap-12 px-4 py-28 md:px-8 md:py-40 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
        <SplitReveal className="display max-w-[16ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] text-fg">How we work.</SplitReveal>
        <Fade as="ul" group className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {principles.map((p) => (
            <li key={p.title} className="flex flex-col gap-3 border-t border-line pt-5">
              <h3 className="text-lg font-medium text-fg">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-dim">{p.body}</p>
            </li>
          ))}
        </Fade>
      </section>

      {leadership.length > 0 && (
        <section aria-labelledby="team-heading" className="border-y border-line bg-surface">
          <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 md:py-24">
            <h2 id="team-heading" className="display mb-12 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] text-fg">Leadership</h2>
            <Fade as="ul" group className="grid gap-12 md:grid-cols-2">
              {leadership.map((l) => (
                <li key={l.name} className="flex flex-col gap-3 border-t border-line pt-5">
                  <h3 className="display text-2xl text-fg">{l.name}</h3>
                  <p className="text-sm text-dim">{l.role}</p>
                  <p className="max-w-[56ch] text-base leading-relaxed text-dim">{l.bio}</p>
                </li>
              ))}
            </Fade>
          </div>
        </section>
      )}

      <section className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[60ch] text-lg text-fg">
            Looking for snow and ice management? That is handled by our separate snow business.
          </p>
          <a href={site.snowUrl} target="_blank" rel="noopener" className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">
            Alvarado Snow Removal
          </a>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-wrap gap-x-8 gap-y-3 px-4 py-10 md:px-8">
          <Link href="/process" className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">Our process</Link>
          <Link href="/services" className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">What we build</Link>
          <Link href="/service-areas" className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">Where we work</Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
