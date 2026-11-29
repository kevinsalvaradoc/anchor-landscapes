import { jsonLd } from "@/lib/seo";
import Link from "next/link";
import { Plus } from "@phosphor-icons/react/dist/ssr";
import type { Faq } from "@/lib/content/site";
import { TextLink } from "@/components/kit/button";
import { SplitReveal } from "@/components/motion/reveal";
import { KineticMarquee } from "@/components/motion/media";

/** Town names drifting past; scrolling speeds them up and sets their direction. The first set is the accessible one. */
export function Towns({ towns, heading = "Designing and building across the North Shore." }: { towns: { name: string; slug: string }[]; heading?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className={`flex shrink-0 items-center gap-14 pr-14 motion-reduce:flex-wrap motion-reduce:gap-y-2 motion-reduce:px-4 md:motion-reduce:px-8 ${hidden ? "motion-reduce:hidden" : ""}`}>
      {towns.map((t) => (
        <li key={t.slug}>
          <Link
            href={`/service-areas/${t.slug}`}
            tabIndex={hidden ? -1 : undefined}
            className="text-[clamp(2.25rem,5.4vw,4.75rem)] font-medium tracking-[-0.04em] whitespace-nowrap text-fg/45 transition-colors duration-300 hover:text-fg focus-visible:text-fg"
          >
            {t.name}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-labelledby="towns-heading" className="border-y border-line py-24 md:py-32">
      <div className="mx-auto mb-12 flex max-w-[1440px] items-end justify-between gap-6 px-4 md:px-8">
        <SplitReveal id="towns-heading" className="display max-w-[22ch] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] text-fg">
          {heading}
        </SplitReveal>
        <TextLink href="/service-areas" className="shrink-0">
          Service areas
        </TextLink>
      </div>
      <KineticMarquee>
        {row(false)}
        {row(true)}
      </KineticMarquee>
    </section>
  );
}

export function FaqSection({ faqs, heading = "Questions before you start." }: { faqs: Faq[]; heading?: string }) {
  if (faqs.length === 0) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  return (
    <section aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-28 md:px-8 md:py-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
        <SplitReveal id="faq-heading" className="display max-w-[14ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] text-fg">
          {heading}
        </SplitReveal>
        <div className="border-t border-line">
          {faqs.map((f) => (
            <details key={f.question} className="faq group border-b border-line">
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-fg transition-colors hover:text-accent-fg [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="grid size-9 shrink-0 place-items-center border border-line transition-[transform,background-color] duration-300 ease-[var(--ease-out-strong)] group-open:rotate-45 group-open:bg-fg/5">
                  <Plus size={16} aria-hidden />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 text-base leading-relaxed text-dim">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </section>
  );
}
