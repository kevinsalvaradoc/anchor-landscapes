import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { ServiceCategory } from "@/lib/content/site";
import { site } from "@/lib/content/site";
import { ButtonLink, TextLink } from "@/components/kit/button";
import { HorizontalPan } from "@/components/motion/media";
import { SplitReveal } from "@/components/motion/reveal";

/** Services as a pinned horizontal gallery (desktop) / swipeable row (mobile). */
export function ServicesPan({ services, heading }: { services: ServiceCategory[]; heading: string }) {
  return (
    <HorizontalPan
      intro={
        <div className="mx-auto mb-10 flex w-full max-w-[1440px] items-end justify-between gap-6 px-4 md:px-8 lg:mb-14">
          <SplitReveal className="display max-w-[16ch] text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.02] text-fg">{heading}</SplitReveal>
          <TextLink href="/services" className="hidden shrink-0 md:inline-flex">
            All services
          </TextLink>
        </div>
      }
    >
      {services.map((s) => (
        <Link
          key={s.slug}
          href={s.href}
          data-pan-card
          className="group flex w-[78vw] shrink-0 snap-start flex-col gap-5 sm:w-[46vw] lg:w-[clamp(320px,27vw,440px)]"
        >
          <span className="relative block aspect-[4/5] overflow-hidden bg-surface">
            {s.photo && (
              <span data-pan-img className="absolute inset-y-0 -inset-x-[12%] block">
                <Image
                  src={s.photo.src}
                  alt={s.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 34vw, (min-width: 640px) 56vw, 92vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-out-strong)] group-hover:scale-[1.05]"
                />
              </span>
            )}
            <span className="absolute top-4 right-4 grid size-10 place-items-center bg-canvas/70 text-fg opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
              <ArrowUpRight size={18} aria-hidden />
            </span>
          </span>
          <span className="flex flex-col gap-2">
            <span className="text-2xl font-medium tracking-tight text-fg"><span className="draw">{s.title}</span></span>
            <span className="max-w-[36ch] text-[15px] leading-relaxed text-dim">{s.summary}</span>
          </span>
        </Link>
      ))}
      <div data-pan-card className="flex w-[78vw] shrink-0 snap-start flex-col justify-end gap-5 border border-line p-8 sm:w-[46vw] lg:w-[clamp(320px,27vw,440px)]">
        <p className="text-2xl font-medium tracking-tight text-fg">Not sure where to start?</p>
        <p className="text-[15px] leading-relaxed text-dim">Most projects combine several of these. We plan them as one.</p>
        <ButtonLink href={site.consultationHref} className="self-start">
          Talk to us
        </ButtonLink>
      </div>
      <span aria-hidden className="w-px shrink-0 lg:w-[4vw]" />
    </HorizontalPan>
  );
}
