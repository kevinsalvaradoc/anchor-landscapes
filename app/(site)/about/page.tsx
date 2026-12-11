import type { Metadata } from "next";
import Image from "next/image";
import { ChatsCircle, ClipboardText, Compass, Hammer } from "@phosphor-icons/react/dist/ssr";
import { pageMeta } from "@/lib/seo";
import { getAbout } from "@/lib/cms";
import { Eyebrow } from "@/components/kit/eyebrow";
import { Fade, SplitReveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";

export const metadata: Metadata = pageMeta({
  title: "About Us | Anchor Landscapes",
  description:
    "Anchor Landscapes specializes in landscape design and construction on Chicago's North Shore, with one dedicated team from design to completion. Founded by Kevin A.",
  path: "/about",
});

const STANDARD_ICONS = [Compass, Hammer, ClipboardText, ChatsCircle];

/**
 * About page, in Kevin's order (10 Dec 2026): hero → our story → meet the
 * founder → timeline → broader construction background → standards →
 * philosophy → closing invitation. Content comes from the "about-page" global.
 */
export default async function AboutPage() {
  const a = await getAbout();

  return (
    <>
      <PageHero crumbs={[{ label: "About", href: "/about" }]} title={a.heroHeading} summary={a.heroIntro} photo={a.heroPhoto} />

      {/* Our story */}
      <section aria-labelledby="story-heading" className="mx-auto grid max-w-[1440px] gap-10 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
        <div className="flex flex-col gap-3 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Our story</Eyebrow>
          <SplitReveal id="story-heading" className="display max-w-[14ch] text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.05]">
            {a.storyHeading}
          </SplitReveal>
        </div>
        <Fade group className="flex flex-col gap-5">
          {a.story.map((p, i) => (
            <p key={i} className={i === 0 ? "font-heading text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.3] font-medium text-heading" : "max-w-[60ch] text-lg leading-relaxed text-fg"}>
              {p}
            </p>
          ))}
        </Fade>
      </section>

      {/* Meet the founder */}
      <section aria-labelledby="founder-heading" className="border-y border-line bg-surface">
        <div className={`mx-auto grid max-w-[1440px] gap-10 px-4 py-24 md:px-8 md:py-28 lg:gap-20 ${a.founderPhoto ? "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"}`}>
          <div className="flex flex-col gap-5">
            {a.founderPhoto && (
              <div className="relative aspect-[4/5] overflow-hidden bg-raised">
                <Image src={a.founderPhoto.src} alt={a.founderPhoto.alt || a.founderName} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
              </div>
            )}
            <Eyebrow>Meet the founder</Eyebrow>
            <SplitReveal id="founder-heading" className="display text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.05]">
              {`Meet ${a.founderName}`}
            </SplitReveal>
            <p className="text-[15px] font-semibold text-heading">{a.founderRole}</p>
            <p className="max-w-[40ch] font-heading text-[1.5rem] leading-[1.3] text-heading italic">{a.founderTagline}</p>
          </div>
          <Fade group className="flex flex-col gap-5 lg:pt-2">
            {a.founderBio.map((p, i) => (
              <p key={i} className="max-w-[60ch] text-lg leading-relaxed text-fg">
                {p}
              </p>
            ))}
          </Fade>
        </div>
      </section>

      {/* Timeline */}
      <section aria-labelledby="journey-heading" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-32">
        <div className="mb-14 flex flex-col gap-3">
          <Eyebrow>Our journey</Eyebrow>
          <SplitReveal id="journey-heading" className="display text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.05]">
            {a.timelineHeading}
          </SplitReveal>
        </div>
        <Fade as="ol" group className="border-t border-line">
          {a.timeline.map((t) => (
            <li key={t.period + t.title} className="grid gap-2 border-b border-line py-7 md:grid-cols-[minmax(0,0.5fr)_minmax(0,0.8fr)_minmax(0,1.4fr)] md:gap-10">
              <span className="font-heading text-[2rem] leading-none font-medium text-heading lining-nums tabular-nums">{t.period}</span>
              <span className="text-lg font-semibold text-heading">{t.title}</span>
              <span className="max-w-[58ch] text-[15px] leading-relaxed text-dim">{t.body}</span>
            </li>
          ))}
        </Fade>
      </section>

      {/* Broader construction background */}
      <section aria-labelledby="background-heading" className="border-t border-line bg-raised">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-24 md:px-8 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
          <div className="flex flex-col gap-4">
            <Eyebrow>A broader perspective</Eyebrow>
            <SplitReveal id="background-heading" className="display max-w-[14ch] text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.05]">
              {a.backgroundHeading}
            </SplitReveal>
            <p className="max-w-[52ch] text-lg leading-relaxed text-dim">{a.backgroundIntro}</p>
          </div>
          <Fade as="ul" group className="border-t border-line">
            {a.companies.map((c) => (
              <li key={c.name} className="flex items-center gap-5 border-b border-line py-6">
                {c.photo && (
                  <span className="relative block size-24 shrink-0 overflow-hidden bg-surface sm:size-28">
                    <Image src={c.photo.src} alt={c.photo.alt || c.name} fill sizes="112px" className="object-cover" />
                  </span>
                )}
                <span className="flex flex-col gap-1">
                  <span className="font-heading text-[1.6rem] leading-tight font-medium text-heading">{c.name}</span>
                  <span className="text-[15px] leading-relaxed text-dim">{c.body}</span>
                </span>
              </li>
            ))}
          </Fade>
        </div>
      </section>

      {/* Standards */}
      <section aria-labelledby="standards-heading" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-32">
        <div className="mb-12 flex flex-col gap-3">
          <Eyebrow>Our values</Eyebrow>
          <SplitReveal id="standards-heading" className="display text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.05]">
            {a.standardsHeading}
          </SplitReveal>
        </div>
        <Fade as="ul" group className="grid gap-4 sm:grid-cols-2">
          {a.standards.map((s, i) => {
            const Icon = STANDARD_ICONS[i % STANDARD_ICONS.length];
            return (
              <li key={s.title} className="flex flex-col gap-3 border border-line bg-surface p-7 md:p-9">
                <Icon size={28} weight="light" aria-hidden className="text-accent-fg" />
                <h3 className="font-heading text-[1.6rem] leading-tight font-medium text-heading">{s.title}</h3>
                <p className="max-w-[44ch] text-[15px] leading-relaxed text-dim">{s.body}</p>
              </li>
            );
          })}
        </Fade>
      </section>

      {/* Philosophy */}
      <section aria-label="Our philosophy" className="border-t border-line">
        <div className="mx-auto max-w-[60rem] px-4 py-20 text-center md:px-8 md:py-28">
          <Eyebrow className="justify-center">Our philosophy</Eyebrow>
          <SplitReveal as="p" className="display mt-4 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08]">
            {a.philosophy}
          </SplitReveal>
        </div>
      </section>

      <CtaBand heading={a.ctaHeading} />
    </>
  );
}
