import Image from "next/image";
import { site } from "@/lib/content/site";
import { ButtonAnchor, ButtonLink } from "@/components/kit/button";
import { Magnetic, Parallax } from "@/components/motion/media";
import { SplitReveal } from "@/components/motion/reveal";

/** The closing action every page ends on: a photo panel with one clear ask. */
export function CtaBand({ heading, body }: { heading?: string; body?: string }) {
  heading ||= "Let's plan your outdoor space.";
  body ||= "Tell us about the property and what you have in mind. We will set up a time to walk it with you.";
  return (
    <section aria-labelledby="cta-heading" className="px-3 pb-3 md:px-4 md:pb-4">
      <div className="relative isolate mx-auto flex min-h-[72vh] max-w-[1600px] flex-col justify-end overflow-hidden px-6 py-14 md:px-14 md:py-20">
        <Parallax fill className="-z-10" amount={10}>
          <Image src="/images/placeholder/outdoor-kitchen.webp" alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-canvas via-canvas/75 to-canvas/30" />
        <SplitReveal id="cta-heading" by="chars" className="display max-w-[14ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] text-fg">
          {heading}
        </SplitReveal>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[44ch] text-lg leading-relaxed text-fg/80">{body}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <ButtonLink href={site.consultationHref} className="h-14 px-8 text-base">
                Request a Consultation
              </ButtonLink>
            </Magnetic>
            <ButtonAnchor href={site.phone.href} className="h-14 px-7 text-base">{site.phone.display}</ButtonAnchor>
          </div>
        </div>
      </div>
    </section>
  );
}
