import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { HomeHero } from "@/components/home/home-hero";
import { ServicesPan } from "@/components/home/services-pan";
import { ProcessStack } from "@/components/home/process-stack";
import { FeaturedProjects, Testimonials } from "@/components/home/gated-sections";
import { FaqSection, Towns } from "@/components/home/towns-and-faq";
import { CtaBand } from "@/components/page/cta-band";
import { ScrubWords } from "@/components/motion/reveal";
import { getHome, getProjects, getServices, getTestimonials, getTowns } from "@/lib/cms";

export const metadata: Metadata = pageMeta({
  title: "Anchor Landscapes | Landscape Design & Build, North Shore",
  description: "Anchor Landscapes designs and builds complete outdoor spaces on Chicago's North Shore: patios, walls, decks, pergolas, kitchens and planting, from one team.",
  path: "/",
});

export default async function Home() {
  const [home, services, projects, testimonials, towns] = await Promise.all([
    getHome(),
    getServices(),
    getProjects(),
    getTestimonials(),
    getTowns(),
  ]);
  const featured = projects.filter((p) => p.featured).concat(projects.filter((p) => !p.featured));

  return (
    <>
      <HomeHero hero={home} />

      <section aria-label="About Anchor" className="mx-auto max-w-[1440px] px-4 py-32 md:px-8 md:py-48">
        <ScrubWords className="max-w-[30ch] text-[clamp(1.75rem,3.7vw,3.4rem)] leading-[1.12] font-medium tracking-[-0.03em] text-fg">
          {home.intro}
        </ScrubWords>
      </section>

      <ServicesPan services={services} heading={home.servicesHeading} />
      <FeaturedProjects projects={featured} />
      <ProcessStack steps={home.process} heading={home.processHeading} />
      <Testimonials items={testimonials} />
      <Towns towns={towns} />
      <FaqSection faqs={home.faqs} />
      <CtaBand heading={home.ctaHeading} body={home.ctaBody} />
    </>
  );
}
