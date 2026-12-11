import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { ProcessList } from "@/components/process/process-list";
import { FaqSection } from "@/components/home/towns-and-faq";
import { processDetail, stepPhotos } from "@/lib/content/site";
import { getHome } from "@/lib/cms";

export const metadata: Metadata = pageMeta({
  title: "Our Process | Anchor Landscapes",
  description: "Our design and construction process in five steps: discover, design, plan, build and enjoy, with one dedicated team from concept to completion.",
  path: "/process",
});

export default async function ProcessPage() {
  const home = await getHome();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Process", href: "/process" }]}
        title="Our Design & Construction Process."
        summary="Five stages and one dedicated team. The design, scope, investment and schedule are agreed before construction begins, so you know what you are approving."
        photo={{ src: "/images/placeholder/hero-plan.webp", alt: "Pencil drawing of a pergola over a backyard deck", width: 2400, height: 1600, placeholder: true }}
      />

      <ProcessList steps={processDetail} photos={stepPhotos} />

      <FaqSection faqs={home.faqs.slice(0, 2)} />
      <CtaBand />
    </>
  );
}
