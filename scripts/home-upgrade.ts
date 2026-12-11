/**
 * Fills or upgrades the Home page global: sets every field on an empty record,
 * otherwise replaces only fields that still hold an earlier default (so edits
 * made in /admin are kept). Shared by seed-content.ts and apply-wording.ts.
 */
import type { Payload } from "payload";
import { hero, homeFaqs, homeIntro, processSteps, trustPoints, whyAnchor } from "../lib/content/site";

export async function upgradeHome(payload: Payload) {
  const homeDefaults = {
    headline: hero.headline,
    subheadline: hero.sub,
    intro: homeIntro,
    servicesHeading: "Complete outdoor transformations.",
    servicesIntro: "Design, construction and the details that make an outdoor space feel like home.",
    processHeading: "A clear, collaborative process.",
    processIntro: "From the first conversation to your final walkthrough.",
    processSteps: processSteps,
    trustPoints,
    whyHeading: whyAnchor.heading,
    whyPoints: whyAnchor.points,
    faqs: homeFaqs,
  };
  // Earlier default wording (original build, 5 Dec brief) replaced by later client direction
  // (7 Dec homepage reference). Only fields still holding one of these untouched defaults
  // are upgraded; anything edited in /admin is left alone.
  const superseded: Record<string, unknown[]> = {
    headline: ["Outdoor spaces, designed and built by one team.", "Outdoor living, thoughtfully designed."],
    subheadline: [
      "From the first plan to the final stone, one team on Chicago's North Shore.",
      "From intimate garden retreats to complete outdoor transformations. Serving Chicago's North Shore.",
    ],
    intro: [
      "Anchor plans and builds complete outdoor spaces on Chicago's North Shore. One team takes your project from the first drawing to the final stone, so nothing gets lost between design and build.",
      "Anchor is one point of contact for your whole outdoor project. We design it with you, put the scope in writing, then manage construction and coordinate qualified trades through to the final walkthrough.",
    ],
    servicesHeading: ["What we design and build.", "Designed for the way you live."],
    processHeading: ["How a project runs.", "A considered process."],
    whyHeading: ["Why homeowners choose Anchor."],
  };
  const home = await payload.findGlobal({ slug: "home-page" });
  if (!home?.headline) {
    await payload.updateGlobal({ slug: "home-page", data: homeDefaults });
  } else {
    const upgrade: Record<string, unknown> = {};
    for (const [key, olds] of Object.entries(superseded)) {
      if (olds.includes((home as unknown as Record<string, unknown>)[key])) upgrade[key] = homeDefaults[key as keyof typeof homeDefaults];
    }
    const steps = (home.processSteps ?? []).map((x) => x.title).join("|");
    if (["Consultation|Design|Proposal|Build|Walkthrough", "Consultation|Design & Planning|Proposal|Construction|Walkthrough"].includes(steps)) upgrade.processSteps = processSteps;
    const trust = (home.trustPoints ?? []).map((x) => x.title).join("|");
    if (!trust || trust === "Thoughtful Design|Quality Craftsmanship|Dedicated Project Management") upgrade.trustPoints = trustPoints;
    if (!home.whyHeading) upgrade.whyHeading = whyAnchor.heading;
    if (!home.servicesIntro) upgrade.servicesIntro = homeDefaults.servicesIntro;
    if (!home.processIntro) upgrade.processIntro = homeDefaults.processIntro;
    if (!home.whyPoints?.length) upgrade.whyPoints = whyAnchor.points;
    if (Object.keys(upgrade).length) {
      await payload.updateGlobal({ slug: "home-page", data: upgrade });
      payload.logger.info(`Home page upgraded: ${Object.keys(upgrade).join(", ")}`);
    }
  }
}
