import { jsonLd } from "@/lib/seo";
import { Plus } from "@phosphor-icons/react/dist/ssr";
import type { Faq } from "@/lib/content/site";
import { SplitReveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/kit/eyebrow";

/** Accordion of questions with its FAQPage schema (native <details>, smooth height where supported). */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  return (
    <div className="border-t border-line">
      {faqs.map((f) => (
        <details key={f.question} className="faq group border-b border-line">
          <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium text-fg transition-colors hover:text-accent-fg [&::-webkit-details-marker]:hidden">
            {f.question}
            <span className="grid size-9 shrink-0 place-items-center border border-line transition-[transform,background-color] duration-300 ease-[var(--ease-out-strong)] group-open:rotate-45 group-open:bg-fg/5">
              <Plus size={16} aria-hidden />
            </span>
          </summary>
          <p className="max-w-[62ch] pb-7 text-base leading-relaxed text-dim">{f.answer}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </div>
  );
}

export function FaqSection({ faqs, heading = "Questions before you start." }: { faqs: Faq[]; heading?: string }) {
  if (faqs.length === 0) return null;
  return (
    <section aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
        <div className="flex flex-col gap-3">
          <Eyebrow>Questions</Eyebrow>
          <SplitReveal id="faq-heading" className="display max-w-[14ch] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.04]">
            {heading}
          </SplitReveal>
        </div>
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}
