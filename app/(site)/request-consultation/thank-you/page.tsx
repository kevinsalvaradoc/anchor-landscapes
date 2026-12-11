import { SplitReveal } from "@/components/motion/reveal";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ThankYouConversion } from "@/components/analytics/thank-you-conversion";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { site } from "@/lib/content/site";

// Conversion page for Google Ads and GA4; kept out of search results.
export const metadata: Metadata = pageMeta({
  title: "Thank you | Anchor Landscapes",
  description: "Your consultation request has been received.",
  path: "/request-consultation/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <>
    <Suspense fallback={null}>
      <ThankYouConversion />
    </Suspense>
    <section className="mx-auto flex min-h-[80dvh] max-w-[1100px] flex-col justify-center gap-8 px-4 pt-32 pb-24 md:px-8">
      <span className="text-sm text-accent-fg">Request received</span>
      <SplitReveal as="h1" on="load" by="chars" delay={0.2} className="display max-w-[16ch] text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.03]">
        Thank you. We will be in touch.
      </SplitReveal>
      <p className="max-w-[52ch] text-lg leading-relaxed text-dim">
        We have your inquiry and a confirmation is on its way to your inbox. Next, our team reviews the details and contacts you for a short discovery call. If the project is a good fit, we then arrange a site visit.
      </p>
      <div className="flex flex-wrap gap-x-8 gap-y-3">
        <a href={site.phone.href} className="text-base font-medium tabular-nums text-fg underline underline-offset-4 hover:text-accent-fg">
          Call {site.phone.display}
        </a>
        <Link href="/services" className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">
          Browse services
        </Link>
        <Link href="/" className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">
          Back to home
        </Link>
      </div>
    </section>
    </>
  );
}
