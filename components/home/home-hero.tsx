import Image from "next/image";
import { site } from "@/lib/content/site";
import type { HomeContent } from "@/lib/cms";
import { ButtonAnchor, ButtonLink } from "@/components/kit/button";
import { HeroMedia } from "@/components/motion/media";
import { Fade, ScrollExit, SplitReveal } from "@/components/motion/reveal";

export function HomeHero({ hero }: { hero: Pick<HomeContent, "headline" | "sub" | "built"> }) {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate flex min-h-[100dvh] flex-col justify-end overflow-hidden">
      <HeroMedia curtain className="absolute inset-0 -z-10">
        <Image src={hero.built.src} alt={hero.built.alt} fill preload fetchPriority="high" quality={85} sizes="100vw" className="object-cover" />
      </HeroMedia>
      {/* Legibility: top for the header, bottom for the headline */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 bg-gradient-to-b from-canvas/85 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-gradient-to-t from-canvas via-canvas/70 to-transparent" />

      <ScrollExit className="mx-auto grid w-full max-w-[1440px] gap-8 px-4 pb-24 md:px-8 md:pb-16 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <SplitReveal
          as="h1"
          id="hero-heading"
          on="load"
          desktopOnly
          by="chars"
          delay={0.55}
          className="display max-w-[14ch] text-[clamp(2.75rem,6.4vw,6rem)] leading-[0.98] text-fg"
        >
          {hero.headline}
        </SplitReveal>
        <Fade group desktopOnly delay={0.85} className="flex flex-col gap-6 lg:pb-3">
          <p className="max-w-[40ch] text-lg leading-relaxed text-fg/80">{hero.sub}</p>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={site.consultationHref}>Request a Consultation</ButtonLink>
            <ButtonAnchor href={site.phone.href}>{site.phone.display}</ButtonAnchor>
          </div>
        </Fade>
      </ScrollExit>
    </section>
  );
}
