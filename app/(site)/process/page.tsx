import type { Metadata } from "next";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { ProcessScroller } from "@/components/process/process-scroller";
import { ProcessList } from "@/components/process/process-list";
import { stepPhotos } from "@/components/home/process-stack";
import { FaqSection } from "@/components/home/towns-and-faq";
import { processDetail, site } from "@/lib/content/site";
import { getHome } from "@/lib/cms";

export const metadata: Metadata = {
  title: `Our Process: From Drawing to Built | ${site.name}`,
  description: "How an Anchor Landscapes project runs: consultation, design, proposal, build and final walkthrough, with one team throughout.",
  alternates: { canonical: "/process" },
};

export default async function ProcessPage() {
  const home = await getHome();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Process", href: "/process" }]}
        title="From the first walk to the final walkthrough."
        summary="Five stages, one team. Everything is agreed on the drawing before it is built, so what you approve is what you get."
        photo={{ src: "/images/placeholder/hero-plan.webp", alt: "Pencil drawing of a pergola over a backyard deck", width: 2400, height: 1600, placeholder: true }}
      />

      <ProcessScroller steps={processDetail} photos={stepPhotos} />
      <ProcessList steps={processDetail} photos={stepPhotos} />

      <FaqSection faqs={home.faqs.slice(0, 2)} />
      <CtaBand />
    </>
  );
}
