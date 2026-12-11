import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ProcessRail } from "@/components/home/process-rail";
import { TextLink } from "@/components/kit/button";
import { Eyebrow } from "@/components/kit/eyebrow";
import { Fade, PopGroup, SplitReveal } from "@/components/motion/reveal";

/*
  Reusable sections for the service template (client brief, 5 Dec 2026):
  hero → homeowner benefits → options and scope → process → FAQs →
  related services and towns → consultation band.
*/

type Item = { title: string; body: string };

/** Lifestyle first: the lead statement and three homeowner benefits (heading per final revisions, 10 Dec 2026). */
export function BenefitsSection({
  lead,
  more = [],
  benefits = [],
  heading = "Designed Around Your Lifestyle.",
  eyebrow = "Why it matters",
  photos,
}: {
  lead?: string;
  more?: string[];
  benefits?: Item[];
  heading?: string;
  eyebrow?: string;
  /** Optional photo per benefit title (deck materials). Cards without one show text only. */
  photos?: Record<string, { src: string; alt: string }>;
}) {
  if (!lead && benefits.length === 0) return null;
  return (
    <section aria-labelledby="benefits-heading" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-32">
      <div className="mb-12 flex flex-col gap-3">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitReveal id="benefits-heading" className="display max-w-[20ch] text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.04]">
          {heading}
        </SplitReveal>
      </div>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
        {lead && <p className="font-heading text-[clamp(1.9rem,3.2vw,2.9rem)] leading-[1.15] font-medium text-heading">{lead}</p>}
        {more.length > 0 && (
          <div className="flex flex-col gap-5 lg:pt-2">
            {more.map((p) => (
              <p key={p} className="max-w-[52ch] text-lg leading-relaxed text-dim">{p}</p>
            ))}
          </div>
        )}
      </div>
      {benefits.length > 0 && (
        <Fade as="ul" group className="mt-16 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {benefits.map((b) => (
            <li key={b.title} className="flex flex-col gap-3 border-t border-line pt-6">
              {photos?.[b.title] && (
                <span className="relative mb-2 block aspect-[4/3] overflow-hidden bg-surface">
                  <Image src={photos[b.title].src} alt={photos[b.title].alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                </span>
              )}
              <h3 className="font-heading text-[1.75rem] leading-tight font-medium text-heading">{b.title}</h3>
              <p className="text-[15px] leading-relaxed text-dim">{b.body}</p>
            </li>
          ))}
        </Fade>
      )}
    </section>
  );
}

/** Material and design options, the scope of work, and what shapes the price, on the sage band. */
export function OptionsSection({
  materials = [],
  scope = [],
  scopeHeading = "What the work includes",
  scopeItems,
  costFactors = [],
}: {
  materials?: string[];
  scope?: string[];
  scopeHeading?: string;
  /** Category pages: titled items instead of plain steps. */
  scopeItems?: Item[];
  costFactors?: string[];
}) {
  return (
    <section aria-labelledby="options-heading" className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-4 py-24 md:px-8 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <Eyebrow>Options and scope</Eyebrow>
            <SplitReveal id="options-heading" className="display max-w-[14ch] text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.04]">
              Made around your home.
            </SplitReveal>
          </div>
          {materials.length > 0 && (
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold text-heading">Material and design options</h3>
              <PopGroup className="flex flex-wrap gap-2">
                {materials.map((m) => (
                  <li key={m} className="border border-fg/25 bg-raised px-4 py-2 text-[15px] text-fg">
                    {m}
                  </li>
                ))}
              </PopGroup>
            </div>
          )}
          {costFactors.length > 0 && (
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold text-heading">What shapes the price</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-fg">
                {costFactors.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="max-w-[48ch] text-[15px] leading-relaxed text-dim">Your proposal is tailored to the agreed scope, site conditions and materials.</p>
            </div>
          )}
        </div>
        <div>
          <h3 className="mb-5 text-sm font-semibold text-heading">{scopeHeading}</h3>
          {scopeItems ? (
            <Fade as="ul" group className="border-t border-line">
              {scopeItems.map((x) => (
                <li key={x.title} className="grid gap-1.5 border-b border-line py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8">
                  <span className="text-[17px] font-medium text-fg">{x.title}</span>
                  <span className="text-[15px] leading-relaxed text-dim">{x.body}</span>
                </li>
              ))}
            </Fade>
          ) : (
            <Fade as="ol" group className="border-t border-line">
              {scope.map((step, i) => (
                <li key={step} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-line py-5">
                  <span className="font-heading text-xl tabular-nums lining-nums text-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[17px] text-fg">{step}</span>
                </li>
              ))}
            </Fade>
          )}
        </div>
      </div>
    </section>
  );
}

/** The five-step process, compact. */
export function ProcessSection({ steps, heading = "Our Design & Construction Process." }: { steps: Item[]; heading?: string }) {
  return (
    <section aria-labelledby="process-heading" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-32">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <Eyebrow>Our process</Eyebrow>
          <SplitReveal id="process-heading" className="display max-w-[18ch] text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.04]">
            {heading}
          </SplitReveal>
        </div>
        <TextLink href="/process">Our process in detail</TextLink>
      </div>
      <ProcessRail steps={steps} />
    </section>
  );
}

/** Related services and the towns served, side by side. */
export function RelatedAndTowns({
  related,
  relatedHeading = "Often planned together",
  towns,
  townsHeading,
}: {
  related: { title: string; href: string }[];
  relatedHeading?: string;
  towns: { name: string; slug: string }[];
  townsHeading: string;
}) {
  return (
    <section aria-label="Related services and service areas" className="border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-4 py-24 md:px-8 md:py-28 lg:grid-cols-2 lg:gap-24">
        {related.length > 0 && (
          <div className="flex flex-col gap-6">
            <h2 className="display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.08]">{relatedHeading}</h2>
            <Fade as="ul" group className="border-t border-line">
              {related.map((r) => (
                <li key={r.href} className="border-b border-line">
                  <Link href={r.href} className="group flex min-h-16 items-center justify-between gap-4 py-4 text-[17px] font-medium text-fg transition-colors hover:text-accent-fg">
                    {r.title}
                    <ArrowUpRight size={18} aria-hidden className="shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </Fade>
          </div>
        )}
        <div className="flex flex-col gap-6">
          <h2 className="display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.08]">{townsHeading}</h2>
          <Fade as="ul" group className="grid grid-cols-2 border-t border-line">
            {towns.map((t) => (
              <li key={t.slug} className="border-b border-line">
                <Link href={`/service-areas/${t.slug}`} className="flex min-h-14 items-center py-3 pr-3 font-heading text-[1.35rem] font-medium text-heading transition-colors hover:text-accent-fg">
                  {t.name}
                </Link>
              </li>
            ))}
          </Fade>
        </div>
      </div>
    </section>
  );
}
