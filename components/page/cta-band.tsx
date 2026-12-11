import { site } from "@/lib/content/site";
import { ButtonLink } from "@/components/kit/button";
import { Eyebrow } from "@/components/kit/eyebrow";
import { SplitReveal } from "@/components/motion/reveal";

/** The closing invitation every page ends on: a centered forest band with one clear ask (client homepage reference). */
export function CtaBand({ heading, body, eyebrow = "Your outdoor vision" }: { heading?: string; body?: string; eyebrow?: string }) {
  heading ||= "Tell us what you'd like to build.";
  // Global CTA copy (final revisions, 10 Dec 2026): no automatic site-visit promise.
  body ||= "Tell us about your vision. We'll review your inquiry and contact you to discuss the next steps.";
  return (
    <section aria-labelledby="cta-heading" className="theme-forest">
      <div className="mx-auto flex max-w-[52rem] flex-col items-center gap-5 px-4 py-20 text-center md:px-8 md:py-24">
        <Eyebrow className="!text-[color:var(--dim)]">{eyebrow}</Eyebrow>
        <SplitReveal id="cta-heading" className="display text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.05]">
          {heading}
        </SplitReveal>
        <p className="max-w-[48ch] text-lg leading-relaxed text-dim">{body}</p>
        <div className="mt-3 flex flex-col items-center gap-2">
          <ButtonLink href={site.consultationHref} arrow={false} className="h-13 px-9 text-base">
            Request a Consultation
          </ButtonLink>
          <a href={site.phone.href} className="group inline-flex min-h-11 items-center text-[15px] font-medium tabular-nums text-fg">
            <span className="draw">or call {site.phone.display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
