import Image from "next/image";
import { site, type SitePhoto } from "@/lib/content/site";
import { ButtonLink } from "@/components/kit/button";
import { Parallax, StackCards } from "@/components/motion/media";
import { SplitReveal } from "@/components/motion/reveal";

// Placeholder imagery per step until real project photos exist.
export const stepPhotos: SitePhoto[] = [
  { src: "/images/placeholder/installation.webp", alt: "Terraced planting beds above a level lawn", width: 2400, height: 1800, placeholder: true },
  { src: "/images/placeholder/hero-plan.webp", alt: "Pencil drawing of a pergola over a backyard deck", width: 2400, height: 1600, placeholder: true },
  { src: "/images/placeholder/design-build.webp", alt: "Curved paved seating area with stone steps", width: 1600, height: 2400, placeholder: true },
  { src: "/images/placeholder/hardscaping.webp", alt: "Circular paver patio edged with a low stone wall", width: 2400, height: 1800, placeholder: true },
  { src: "/images/placeholder/hero-built.webp", alt: "Finished pergola over a backyard deck", width: 2400, height: 1600, placeholder: true },
];

/** The process as cards that pin and stack while the heading stays put. */
export function ProcessStack({ steps, heading }: { steps: { title: string; body: string }[]; heading: string }) {
  return (
    <section aria-labelledby="process-heading" className="mx-auto grid max-w-[1440px] gap-12 px-4 py-28 md:px-8 md:py-40 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <SplitReveal id="process-heading" className="display max-w-[14ch] text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.02] text-fg">
          {heading}
        </SplitReveal>
        <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-dim">
          Everything is agreed on the drawing before it is built, so what you approve is what you get.
        </p>
        <ButtonLink href={site.consultationHref} variant="ghost" className="mt-8">
          Start with a consultation
        </ButtonLink>
        <div aria-hidden className="mt-16 hidden items-end gap-5 md:flex">
          <div className="relative h-24 w-px bg-line">
            <div data-stack-bar className="absolute inset-x-0 top-0 h-full origin-top bg-accent" style={{ transform: `scaleY(${1 / steps.length})` }} />
          </div>
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="inline-block overflow-hidden text-6xl font-medium tracking-tight text-fg">
              <span data-stack-counter className="inline-block">01</span>
            </span>
            <span className="text-lg text-dim">/ {String(steps.length).padStart(2, "0")}</span>
          </div>
        </div>
      </div>

      <StackCards>
        {steps.map((step, i) => {
          const photo = stepPhotos[i % stepPhotos.length];
          return (
            <article
              key={step.title}
              data-stack-card
              style={{ top: `calc(7rem + ${i * 1.25}rem)` }}
              className="grid origin-top gap-6 border border-line bg-surface p-6 md:sticky md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:p-8"
            >
              <div className="flex flex-col justify-between gap-8">
                <span className="text-sm tabular-nums text-dim">{String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium tracking-tight text-fg">{step.title}</h3>
                  <p className="max-w-[38ch] text-[15px] leading-relaxed text-dim">{step.body}</p>
                </div>
              </div>
              <Parallax className="aspect-[16/11]" amount={6}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
              </Parallax>
            </article>
          );
        })}
      </StackCards>
    </section>
  );
}
