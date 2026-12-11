// Town pages. Intros and `notes` carry only general, safe local context; the
// 300+ word local copy and town questions live in ./town-copy.ts.
// Intros follow the final revisions (10 Dec 2026) template.

import type { Faq } from "./site";
import { townCopy } from "./town-copy";

export type TownDetail = {
  name: string;
  slug: string;
  county: string;
  intro: string;
  notes: string[];
  /** Service category slugs to feature first on the town page. */
  featured: string[];
  /** ~300+ words of local copy from the CMS; paragraphs separated by blank lines. */
  localContent?: string;
  /** Town-specific questions, shown before the general ones. */
  faqs?: Faq[];
};

const t = (name: string, county: string, intro: string, notes: string[], featured: string[]): TownDetail => ({
  name,
  slug: `${name.toLowerCase().replace(/\s+/g, "-")}-il`,
  county,
  intro,
  notes,
  featured,
  ...townCopy[`${name.toLowerCase().replace(/\s+/g, "-")}-il`],
});

export const townDetails: TownDetail[] = [
  t("Winnetka", "Cook County", "Thoughtful outdoor design and construction for Winnetka homeowners, with one team managing your project from concept to completion.",
    ["Mature trees shape what can be built and where; root zones are planned around, not through.", "Lots near the lake and ravines need careful grading and drainage."],
    ["landscape-design-build", "hardscaping", "pergolas-cabanas"]),
  t("Glencoe", "Cook County", "Thoughtful outdoor design and construction for Glencoe homeowners, with one team managing your project from concept to completion.",
    ["Ravine and lakefront lots often need retaining walls and careful drainage.", "Established planting is worked into the new design where it can be kept."],
    ["landscape-design-build", "hardscaping", "landscape-installation"]),
  t("Lake Forest", "Lake County", "Thoughtful outdoor design and construction for Lake Forest homeowners, with one team managing your project from concept to completion.",
    ["Larger lots suit phased designs built over more than one season.", "Ravines and mature trees are planned around from the first site walk."],
    ["landscape-design-build", "outdoor-kitchens-living", "hardscaping"]),
  t("Highland Park", "Lake County", "Thoughtful outdoor design and construction for Highland Park homeowners, with one team managing your project from concept to completion.",
    ["Sloped and ravine lots often need retaining walls to create level, usable space.", "Drainage is planned before any hardscape goes in."],
    ["hardscaping", "landscape-design-build", "decks-porches"]),
  t("Evanston", "Cook County", "Thoughtful outdoor design and construction for Evanston homeowners, with one team managing your project from concept to completion.",
    ["Smaller lots and narrow side yards shape how equipment gets in and how the site is protected.", "Privacy fencing and screening are common first projects."],
    ["hardscaping", "fencing-privacy", "landscape-installation"]),
  t("Wilmette", "Cook County", "Thoughtful outdoor design and construction for Wilmette homeowners, with one team managing your project from concept to completion.",
    ["Back patios and walkways are often rebuilt together so they match.", "Planting plans follow the sun and shade each yard actually gets."],
    ["hardscaping", "pergolas-cabanas", "landscape-installation"]),
  t("Kenilworth", "Cook County", "Thoughtful outdoor design and construction for Kenilworth homeowners, with one team managing your project from concept to completion.",
    ["Designs respect the setting of older homes and mature planting.", "Stone and material choices are made to suit the architecture."],
    ["landscape-design-build", "hardscaping", "landscape-installation"]),
  t("Northbrook", "Cook County", "Thoughtful outdoor design and construction for Northbrook homeowners, with one team managing your project from concept to completion.",
    ["Many yards combine a new patio with a deck or pergola as one project.", "Grading is checked early so water moves away from the house."],
    ["hardscaping", "decks-porches", "fencing-privacy"]),
  t("Glenview", "Cook County", "Thoughtful outdoor design and construction for Glenview homeowners, with one team managing your project from concept to completion.",
    ["Outdoor kitchens and seating areas are planned with the patio around them.", "Fencing and screening are designed with the planting, not after it."],
    ["outdoor-kitchens-living", "hardscaping", "fencing-privacy"]),
  t("Skokie", "Cook County", "Thoughtful outdoor design and construction for Skokie homeowners, with one team managing your project from concept to completion.",
    ["Compact yards benefit from a plan that makes every part of the space usable.", "Concrete replacement and new walkways are common starting points."],
    ["hardscaping", "fencing-privacy", "landscape-installation"]),
];

export const findTown = (slug: string) => townDetails.find((x) => x.slug === slug);
