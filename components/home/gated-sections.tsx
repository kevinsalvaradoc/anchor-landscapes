import Image from "next/image";
import Link from "next/link";
import { BeforeAfter } from "@/components/projects/before-after";
import { TextLink } from "@/components/kit/button";
import { ImageReveal } from "@/components/motion/media";
import { Fade, SplitReveal } from "@/components/motion/reveal";
import type { ProjectSummary, Testimonial } from "@/lib/content/site";

/** Renders only when real Anchor projects exist. Never fed stock photos. */
export function FeaturedProjects({ projects, heading = "From the drawing to the finished yard." }: { projects: ProjectSummary[]; heading?: string }) {
  if (projects.length === 0) return null;
  const [lead, ...rest] = projects;
  return (
    <section aria-labelledby="projects-heading" className="mx-auto max-w-[1440px] px-4 py-28 md:px-8 md:py-36">
      <div className="mb-12 flex items-end justify-between gap-6">
        <SplitReveal id="projects-heading" className="display max-w-[16ch] text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.02] text-fg">
          {heading}
        </SplitReveal>
        <TextLink href="/projects" className="hidden shrink-0 md:inline-flex">All projects</TextLink>
      </div>
      {lead.before ? (
        <BeforeAfter before={lead.before} after={lead.after} caption={`${lead.title}, ${lead.town}`} sizes="(min-width: 1440px) 1376px, 100vw" />
      ) : (
        <Link href={`/projects/${lead.slug}`} className="block">
          <ImageReveal className="aspect-[16/9]">
            <Image src={lead.after.src} alt={lead.after.alt} fill sizes="100vw" className="object-cover" />
          </ImageReveal>
        </Link>
      )}
      {rest.length > 0 && (
        <Fade group className="mt-12 grid gap-10 md:grid-cols-3">
          {rest.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group flex flex-col gap-4">
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image src={p.after.src} alt={p.after.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-strong)] group-hover:scale-[1.04]" />
              </span>
              <span className="flex items-baseline justify-between gap-4">
                <span className="text-lg font-medium text-fg">{p.title}</span>
                <span className="text-sm text-dim">{p.town}</span>
              </span>
            </Link>
          ))}
        </Fade>
      )}
    </section>
  );
}

/** Renders only when real, verified testimonials exist. */
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-heading" className="mx-auto max-w-[1440px] px-4 py-28 md:px-8 md:py-36">
      <h2 id="testimonials-heading" className="sr-only">What homeowners say</h2>
      <Fade group className="grid gap-12 md:grid-cols-2">
        {items.slice(0, 2).map((t) => (
          <figure key={t.name} className="flex flex-col gap-6 border-t border-line pt-8">
            <blockquote className="text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug font-medium tracking-tight text-fg">&ldquo;{t.quote}&rdquo;</blockquote>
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
