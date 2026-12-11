import Image from "next/image";
import { site, type SitePhoto } from "@/lib/content/site";
import { ButtonLink } from "@/components/kit/button";
import { HeroMedia } from "@/components/motion/media";
import { Fade, SplitReveal } from "@/components/motion/reveal";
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

/**
 * Inner-page header (client mockup, service page): breadcrumb, serif title,
 * a short benefit line and one consultation button on the left; the photo on
 * the right. Without a photo it is a spacious text header.
 */
export function PageHero({ crumbs, title, summary, photo, facts = [], showActions = true }: Props) {
  const text = (
    <div className="flex flex-col gap-6 lg:gap-7">
      <Breadcrumbs items={crumbs} />
      <SplitReveal as="h1" on="load" desktopOnly delay={0.1} className="display max-w-[15ch] text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[1.02]">
        {title}
      </SplitReveal>
      <Fade desktopOnly delay={0.35} className="flex flex-col gap-7">
        <p className="max-w-[46ch] text-lg leading-relaxed text-fg">{summary}</p>
        {showActions && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={site.consultationHref}>Request a Consultation</ButtonLink>
            <a href={site.phone.href} className="group inline-flex min-h-11 items-center text-[15px] font-medium tabular-nums text-fg hover:text-accent-fg">
                <span className="draw">or call {site.phone.display}</span>
              </a>
          </div>
        )}
      </Fade>
    </div>
  );

  const factRow = facts.length > 0 && (
    <dl className="mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-x-8 gap-y-5 border-t border-line px-4 pt-6 sm:grid-cols-4 md:px-8">
      {facts.map((f) => (
        <div key={f.label} className="flex flex-col gap-1">
          <dt className="text-sm text-dim">{f.label}</dt>
          <dd className="text-[15px] font-medium text-fg">{f.value}</dd>
        </div>
      ))}
    </dl>
  );

  if (photo) {
    return (
      <section className="flex flex-col gap-10 pt-[76px] pb-12 md:pb-16">
        <div className="grid lg:min-h-[min(70dvh,620px)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <HeroMedia className="relative aspect-[4/3] overflow-hidden bg-surface sm:aspect-[16/10] lg:order-2 lg:aspect-auto">
            <Image src={photo.src} alt={photo.alt} fill preload fetchPriority="high" quality={85} sizes="(min-width: 1024px) 53vw, 100vw" className="object-cover" />
          </HeroMedia>
          <div className="theme-forest flex flex-col justify-center px-4 py-12 sm:px-8 md:py-16 lg:order-1 lg:px-12 xl:px-16">{text}</div>
        </div>
        {factRow}
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-12 pt-36 pb-16 md:pt-44 md:pb-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">{text}</div>
      {factRow}
    </section>
  );
}
