import Image from "next/image";
import { site, type SitePhoto } from "@/lib/content/site";
import { ButtonAnchor, ButtonLink } from "@/components/kit/button";
import { HeroMedia } from "@/components/motion/media";
import { DrawLine, Fade, ScrollExit, SplitReveal } from "@/components/motion/reveal";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

type Props = {
  crumbs: Crumb[];
  title: string;
  summary: string;
  /** Kept for the CMS shape; no longer shown. */
  code?: string;
  photo?: SitePhoto;
  facts?: { label: string; value: string }[];
  showActions?: boolean;
};

/** Inner-page header: full-bleed photo with the title low on the left, or a spacious text header. */
export function PageHero({ crumbs, title, summary, photo, facts = [], showActions = true }: Props) {
  const body = (
    <ScrollExit className="mx-auto grid w-full max-w-[1440px] gap-8 px-4 md:px-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
      <div className="flex flex-col gap-6">
        <Breadcrumbs items={crumbs} />
        <SplitReveal as="h1" on="load" desktopOnly delay={0.15} className="display max-w-[16ch] text-[clamp(2.6rem,5.6vw,5.25rem)] leading-[0.98] text-fg">
          {title}
        </SplitReveal>
      </div>
      <Fade group desktopOnly delay={0.5} className="flex flex-col gap-6 lg:pb-2">
        <p className="max-w-[44ch] text-lg leading-relaxed text-fg/80">{summary}</p>
        {showActions && (
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={site.consultationHref}>Request a Consultation</ButtonLink>
            <ButtonAnchor href={site.phone.href}>{site.phone.display}</ButtonAnchor>
          </div>
        )}
      </Fade>
    </ScrollExit>
  );

  const factRow = facts.length > 0 && (
    <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">
      <DrawLine className="bg-line" delay={0.6} />
      <dl className="grid grid-cols-2 gap-x-8 gap-y-5 pt-6 sm:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col gap-1">
            <dt className="text-sm text-dim">{f.label}</dt>
            <dd className="text-[15px] font-medium text-fg">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );

  if (photo) {
    return (
      <section className="relative isolate flex min-h-[86dvh] flex-col justify-end gap-10 overflow-hidden pt-32 pb-12 md:pb-16">
        <HeroMedia className="absolute inset-0 -z-10">
          <Image src={photo.src} alt={photo.alt} fill preload fetchPriority="high" quality={85} sizes="100vw" className="object-cover" />
        </HeroMedia>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 bg-gradient-to-b from-canvas/85 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-canvas via-canvas/75 to-canvas/10" />
        {body}
        {factRow}
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-12 pt-36 pb-16 md:pt-44 md:pb-20">
      {body}
      {factRow}
    </section>
  );
}
