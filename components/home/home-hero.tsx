import Image from "next/image";
import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/lib/content/site";
import type { HomeContent } from "@/lib/cms";
import { ButtonLink } from "@/components/kit/button";
import { Eyebrow } from "@/components/kit/eyebrow";
import { HeroMedia } from "@/components/motion/media";
import { Fade, SplitReveal } from "@/components/motion/reveal";

/**
 * Full-width hero (final revisions, 10 Dec 2026, and the concept in that
 * document): a golden-hour outdoor-living photo with a forest scrim and the
 * promise, North Shore line and consultation button over it. "Explore Our
 * Work" appears once real projects exist; until then the phone is secondary.
 */
export function HomeHero({ hero, hasProjects }: { hero: Pick<HomeContent, "headline" | "sub" | "built">; hasProjects: boolean }) {
  return (
    <section aria-labelledby="hero-heading" className="theme-forest relative isolate pt-[76px]">
      <HeroMedia className="absolute inset-x-0 top-[76px] bottom-0 -z-10 overflow-hidden">
        <Image src={hero.built.src} alt={hero.built.alt} fill preload fetchPriority="high" quality={85} sizes="100vw" className="object-cover object-[70%_center]" />
      </HeroMedia>
      <div aria-hidden className="hero-scrim absolute inset-x-0 top-[76px] bottom-0 -z-10" />

      <div className="mx-auto flex min-h-[min(82dvh,760px)] max-w-[1440px] flex-col justify-center gap-6 px-4 py-20 sm:px-8 md:py-24">
        <Eyebrow className="!text-[color:var(--dim)]">Landscape design &amp; construction</Eyebrow>
        <SplitReveal as="h1" id="hero-heading" on="load" desktopOnly delay={0.15} className="display max-w-[28ch] text-[clamp(2.75rem,4.6vw,4.5rem)] leading-[1.03]">
          {hero.headline}
        </SplitReveal>
        <Fade desktopOnly delay={0.45} className="flex flex-col gap-7">
          <div className="flex flex-col gap-3">
            <p className="max-w-[44ch] text-lg leading-relaxed text-fg">{hero.sub}</p>
            <p className="text-[15px] text-dim italic">Serving Chicago&apos;s North Shore and surrounding communities.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <ButtonLink href={site.consultationHref} arrow={false} className="h-13 px-8 text-base">
              Request a Consultation
            </ButtonLink>
            {hasProjects ? (
              <Link href="/projects" className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-fg">
                <span className="draw">Explore Our Work</span>
                <CaretRight size={14} aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </Link>
            ) : (
              <a href={site.phone.href} className="group inline-flex min-h-11 items-center text-[15px] font-semibold tabular-nums text-fg">
                <span className="draw">or call {site.phone.display}</span>
              </a>
            )}
          </div>
        </Fade>
      </div>
    </section>
  );
}
