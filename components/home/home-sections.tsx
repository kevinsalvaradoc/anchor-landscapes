import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChatsCircle, ClipboardText, Compass, Hammer } from "@phosphor-icons/react/dist/ssr";
import type { ServiceCategory, SitePhoto } from "@/lib/content/site";
import { Eyebrow } from "@/components/kit/eyebrow";
import { ImageReveal } from "@/components/motion/media";
import { Fade, SplitReveal } from "@/components/motion/reveal";

/*
  Homepage sections, following the client's homepage reference (7 Dec 2026):
  trust strip → expertise → selected work (data-gated) → about → process →
  testimonials (data-gated) → where we work → closing band.
*/

type Point = { title: string; body: string };

/** Small arrow link ("Explore all services >"). */
export function MoreLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-heading hover:text-accent-fg ${className}`}>
      <span className="draw">{children}</span>
      <ArrowRight size={15} aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-1" />
    </Link>
  );
}

/** Four commitments under the hero, each with a restrained icon (final revisions, 10 Dec 2026). Two by two on mobile. */
const TRUST_ICONS = [Compass, ClipboardText, Hammer, ChatsCircle];

export function TrustStrip({ points }: { points: Point[] }) {
  return (
    <section aria-label="What to expect from Anchor" className="border-b border-line bg-surface">
      <Fade as="ul" group className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-2 px-4 py-6 md:grid-cols-4 md:px-8 md:py-8">
        {points.map((p, i) => {
          const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
          return (
            <li key={p.title} className={`flex flex-col items-center gap-2 px-3 py-3 text-center ${i % 2 === 1 ? "border-l border-line" : ""} ${i === 2 ? "md:border-l md:border-line" : ""}`}>
              <Icon size={26} weight="light" aria-hidden className="text-accent-fg" />
              <span className="text-[15px] font-semibold text-heading">{p.title}</span>
              {p.body && <span className="text-[15px] text-dim">{p.body}</span>}
            </li>
          );
        })}
      </Fade>
    </section>
  );
}

/** Lead with complete transformations, outdoor living and hardscaping (client reference). */
const FEATURED = ["landscape-design-build", "outdoor-kitchens-living", "hardscaping"];

export function FeaturedServices({ services, heading, intro }: { services: ServiceCategory[]; heading: string; intro: string }) {
  const featured = FEATURED.map((slug) => services.find((s) => s.slug === slug)).filter((s) => s !== undefined);
  if (featured.length === 0) return null;
  return (
    <section aria-labelledby="services-heading" className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 md:py-28">
      <div className="mb-10 flex flex-col gap-3 md:mb-12">
        <Eyebrow>Our expertise</Eyebrow>
        <SplitReveal id="services-heading" className="display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05]">
          {heading}
        </SplitReveal>
        <p className="max-w-[60ch] text-lg text-dim">{intro}</p>
      </div>
      <Fade group className="grid gap-10 md:grid-cols-3 md:gap-6">
        {featured.map((s) => (
          <Link key={s.slug} href={s.href} className="group flex flex-col gap-4">
            <span className="relative block aspect-[4/3] overflow-hidden bg-surface">
              {s.photo && (
                <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 768px) 32vw, 100vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-strong)] group-hover:scale-[1.03]" />
              )}
            </span>
            <span className="flex flex-col gap-1">
              <span className="font-heading text-[1.75rem] leading-tight font-medium text-heading transition-colors group-hover:text-accent-fg">{s.title}</span>
              <span className="text-[15px] leading-relaxed text-dim">{s.summary}</span>
            </span>
          </Link>
        ))}
      </Fade>
      <div className="mt-8 flex justify-end">
        <MoreLink href="/services">Explore all services</MoreLink>
      </div>
    </section>
  );
}

/** About Anchor: the founder or team photo replaces the garden photo once Kevin supplies it. */
export function AboutAnchor({ heading, body, photo }: { heading: string; body: string; photo: SitePhoto }) {
  return (
    <section aria-labelledby="about-heading" className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
      <div className="flex flex-col gap-5">
        <Eyebrow>About Anchor</Eyebrow>
        <SplitReveal id="about-heading" className="display max-w-[16ch] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05]">
          {heading}
        </SplitReveal>
        <Fade as="p" className="max-w-[56ch] text-lg leading-relaxed text-fg">
          {body}
        </Fade>
        <MoreLink href="/about">Meet Anchor Landscapes</MoreLink>
      </div>
      <ImageReveal className="aspect-[4/3] bg-surface lg:aspect-[5/4]">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[center_30%]" />
      </ImageReveal>
    </section>
  );
}

/** Process: centered heading over the five numbered steps. */
export function ProcessSectionHome({ heading, intro, children }: { heading: string; intro: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby="process-heading" className="border-y border-line bg-raised">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto mb-14 flex max-w-[44rem] flex-col items-center gap-3 text-center">
          <Eyebrow>Our process</Eyebrow>
          <SplitReveal id="process-heading" className="display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05]">
            {heading}
          </SplitReveal>
          <p className="text-lg text-dim">{intro}</p>
        </div>
        {children}
        <div className="mt-12 flex justify-center">
          <MoreLink href="/process">See the process in detail</MoreLink>
        </div>
      </div>
    </section>
  );
}

/** Where we work: centered heading and the ten towns. */
export function WhereWeWork({ towns }: { towns: { name: string; slug: string }[] }) {
  return (
    <section aria-labelledby="areas-heading" className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto mb-10 flex max-w-[44rem] flex-col items-center gap-3 text-center">
        <Eyebrow>Communities</Eyebrow>
        <SplitReveal id="areas-heading" className="display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05]">
          Rooted in Chicago&apos;s North Shore.
        </SplitReveal>
        <p className="text-lg text-dim">Serving homeowners in the North Shore and surrounding communities.</p>
      </div>
      <Fade as="ul" group className="mx-auto grid max-w-[60rem] grid-cols-2 gap-x-6 sm:grid-cols-3 md:grid-cols-5">
        {towns.map((t) => (
          <li key={t.slug} className="text-center">
            <Link href={`/service-areas/${t.slug}`} className="inline-flex min-h-12 items-center text-[15px] font-semibold text-heading transition-colors hover:text-accent-fg">
              {t.name}
            </Link>
          </li>
        ))}
      </Fade>
      <div className="mt-8 flex justify-center">
        <MoreLink href="/service-areas">Explore our service areas</MoreLink>
      </div>
    </section>
  );
}
