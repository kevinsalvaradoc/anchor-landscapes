/** Writes the current content defaults to JSON (used to tell untouched CMS fields from edited ones). */
import { writeFileSync } from "node:fs";
import { services, hero, homeIntro, processSteps, trustPoints, whyAnchor, homeFaqs } from "../../lib/content/site";
import { categoryDetails, serviceDetails } from "../../lib/content/service-pages";
import { townDetails } from "../../lib/content/towns";

const out = process.argv[2];
writeFileSync(
  out,
  JSON.stringify(
    {
      categories: services.map((c) => ({ ...categoryDetails[c.slug], slug: c.slug, title: c.title, summary: c.summary })),
      pages: serviceDetails,
      towns: townDetails,
      home: {
        headline: hero.headline,
        subheadline: hero.sub,
        intro: homeIntro,
        servicesHeading: "Complete outdoor transformations.",
        servicesIntro: "Design, construction and the details that make an outdoor space feel like home.",
        processHeading: "A clear, collaborative process.",
        processIntro: "From the first conversation to your final walkthrough.",
        processSteps,
        trustPoints,
        whyHeading: whyAnchor.heading,
        whyPoints: whyAnchor.points,
        faqs: homeFaqs,
        ctaHeading: "Let's create something beautiful.",
        ctaBody: "Every exceptional outdoor space begins with a conversation.",
      },
    },
    null,
    1,
  ),
);
console.log("wrote", out);
