import { SplitReveal } from "@/components/motion/reveal";
import Link from "next/link";
import { site } from "@/lib/content/site";

export function NotFoundContent() {
  return (
    <section className="mx-auto flex min-h-[80dvh] max-w-[1100px] flex-col justify-center gap-8 px-4 pt-32 pb-24 md:px-8">
      <span className="text-sm text-dim">Sheet not found</span>
      <SplitReveal as="h1" on="load" by="chars" delay={0.2} className="display max-w-[18ch] text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.03] text-fg">
        This page is not in the drawing set.
      </SplitReveal>
      <p className="max-w-[52ch] text-lg leading-relaxed text-dim">
        The page may have moved when the site was redesigned. Try one of these instead.
      </p>
      <div className="flex flex-wrap gap-x-8 gap-y-3">
        <Link href="/" className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">Home</Link>
        <Link href="/services" className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">Services</Link>
        <Link href={site.consultationHref} className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">Request a Consultation</Link>
      </div>
    </section>
  );
}
