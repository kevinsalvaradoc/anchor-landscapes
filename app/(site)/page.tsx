import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { HomeHero } from "@/components/home/home-hero";
import { AboutAnchor, FeaturedServices, ProcessSectionHome, TrustStrip, WhereWeWork } from "@/components/home/home-sections";
import { ProcessRail } from "@/components/home/process-rail";
import { FeaturedProjects, Testimonials } from "@/components/home/gated-sections";
import { CtaBand } from "@/components/page/cta-band";
import { getHome, getProjects, getServices, getTestimonials, getTowns } from "@/lib/cms";

export const metadata: Metadata = pageMeta({
  title: "Anchor Landscapes | Landscape Design & Construction, North Shore",
  description:
    "Exceptional outdoor living, thoughtfully designed. Anchor Landscapes plans and manages complete outdoor transformations on Chicago's North Shore: patios, walls, decks, pergolas, kitchens and planting.",
  path: "/",
});

/** Homepage order from the client's homepage reference (7 Dec 2026). Proof sections stay hidden until real content exists. */
export default async function Home() {
  const [home, services, projects, testimonials, towns] = await Promise.all([
    getHome(),
    getServices(),
    getProjects(),
    getTestimonials(),
    getTowns(),
  ]);
  const featured = projects.filter((p) => p.featured).concat(projects.filter((p) => !p.featured));
  const aboutPhoto = { src: "/images/placeholder/stone-dining-night.webp", alt: "Stone-walled outdoor dining nook lit at night", width: 1600, height: 2399, placeholder: true };

  return (
    <>
      <HomeHero hero={home} hasProjects={projects.length > 0} />
      <TrustStrip points={home.trust} />
      <FeaturedServices services={services} heading={home.servicesHeading} intro={home.servicesIntro} />
      <FeaturedProjects projects={featured} />
      <AboutAnchor heading={home.whyHeading} body={home.intro} photo={aboutPhoto} />
      <ProcessSectionHome heading={home.processHeading} intro={home.processIntro}>
        <ProcessRail steps={home.process} />
      </ProcessSectionHome>
      <Testimonials items={testimonials} />
      <WhereWeWork towns={towns} />
      <CtaBand heading={home.ctaHeading} body={home.ctaBody} eyebrow="Your outdoor vision" />
    </>
  );
}
