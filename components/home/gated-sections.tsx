import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/kit/button";
import { Eyebrow } from "@/components/kit/eyebrow";
import { ImageReveal } from "@/components/motion/media";
import { Fade, SplitReveal } from "@/components/motion/reveal";
import type { ProjectSummary, Testimonial } from "@/lib/content/site";

/**
 * "Selected work" (client homepage reference): the lead project photo beside a
 * sage panel. Renders only when real Anchor projects exist; never fed stock photos.
 */
export function FeaturedProjects({ projects, heading = "Spaces worth coming home to." }: { projects: ProjectSummary[]; heading?: string }) {
  if (projects.length === 0) return null;
  const [lead] = projects;
  return (
    <section aria-labelledby="projects-heading" className="grid bg-surface lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <Link href={`/projects/${lead.slug}`} className="block">
        <ImageReveal className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px]">
          <Image src={lead.after.src} alt={lead.after.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
        </ImageReveal>
      </Link>
      <div className="flex flex-col justify-center gap-5 px-4 py-14 md:px-12 lg:py-20">
        <Eyebrow>Selected work</Eyebrow>
        <SplitReveal id="projects-heading" className="display max-w-[14ch] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05]">
          {heading}
        </SplitReveal>
        <p className="max-w-[44ch] text-lg leading-relaxed text-fg">
          {lead.title}, {lead.town}. See how thoughtful design, carefully selected materials and coordinated construction can transform a property.
        </p>
        <ButtonLink href="/projects" arrow={false} className="self-start">
          Explore Our Work
        </ButtonLink>
      </div>
    </section>
  );
}

/** Renders only when real, verified testimonials exist. */
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-heading" className="mx-auto max-w-[1440px] px-4 py-28 md:px-8 md:py-36">
      <div className="mx-auto mb-12 flex max-w-[44rem] flex-col items-center gap-3 text-center">
        <Eyebrow>The homeowner experience</Eyebrow>
        <h2 id="testimonials-heading" className="display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05]">Confidence in every step.</h2>
      </div>
      <Fade group className="grid gap-12 md:grid-cols-2">
        {items.slice(0, 2).map((t) => (
          <figure key={t.name} className="flex flex-col gap-6 border-t border-line pt-8">
            <blockquote className="text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug font-heading font-medium text-heading">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="text-[15px] text-dim">
              {t.name}
              {t.town ? `, ${t.town}` : ""}
            </figcaption>
          </figure>
        ))}
      </Fade>
    </section>
  );
}
