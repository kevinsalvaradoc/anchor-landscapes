// Town page drafts. Each town needs ~300 words of genuinely local copy before
// launch (PLAN.md). These intros are short drafts; `notes` carry only general,
// safe local context. Town list still to be confirmed by Kevin.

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
};

const t = (name: string, county: string, intro: string, notes: string[], featured: string[]): TownDetail => ({
  name,
  slug: `${name.toLowerCase().replace(/\s+/g, "-")}-il`,
  county,
  intro,
  notes,
  featured,
});

export const townDetails: TownDetail[] = [
  t("Winnetka", "Cook County", "Landscape design and build for Winnetka homes, from complete backyard renovations to new patios, walls and planting.",
    ["Mature trees shape what can be built and where; root zones are planned around, not through.", "Lots near the lake and ravines need careful grading and drainage."],
    ["landscape-design-build", "hardscaping", "pergolas-cabanas"]),
  t("Glencoe", "Cook County", "Outdoor spaces for Glencoe homeowners, designed and built by one team from first drawing to final walkthrough.",
    ["Ravine and lakefront lots often need retaining walls and careful drainage.", "Established planting is worked into the new design where it can be kept."],
    ["landscape-design-build", "hardscaping", "landscape-installation"]),
  t("Lake Forest", "Lake County", "Landscape design and build for Lake Forest properties, planned as complete outdoor spaces rather than one-off projects.",
    ["Larger lots suit phased designs built over more than one season.", "Ravines and mature trees are planned around from the first site walk."],
    ["landscape-design-build", "outdoor-kitchens-living", "hardscaping"]),
  t("Highland Park", "Lake County", "Patios, walls, decks and complete backyard renovations for Highland Park homes, designed and built by Anchor.",
    ["Sloped and ravine lots often need retaining walls to create level, usable space.", "Drainage is planned before any hardscape goes in."],
    ["hardscaping", "landscape-design-build", "decks-porches"]),
  t("Evanston", "Cook County", "Landscape design and build for Evanston homes, including compact city yards where every foot counts.",
    ["Smaller lots and narrow side yards shape how equipment gets in and how the site is protected.", "Privacy fencing and screening are common first projects."],
    ["hardscaping", "fencing-privacy", "landscape-installation"]),
  t("Wilmette", "Cook County", "Outdoor living for Wilmette homes: patios, pergolas, planting and complete renovations from one team.",
    ["Back patios and walkways are often rebuilt together so they match.", "Planting plans follow the sun and shade each yard actually gets."],
    ["hardscaping", "pergolas-cabanas", "landscape-installation"]),
  t("Kenilworth", "Cook County", "Landscape design and build for Kenilworth homes, planned around the house and the existing landscape.",
    ["Designs respect the setting of older homes and mature planting.", "Stone and material choices are made to suit the architecture."],
    ["landscape-design-build", "hardscaping", "landscape-installation"]),
  t("Northbrook", "Cook County", "Patios, decks, fences and complete backyard renovations for Northbrook homes.",
    ["Many yards combine a new patio with a deck or pergola as one project.", "Grading is checked early so water moves away from the house."],
    ["hardscaping", "decks-porches", "fencing-privacy"]),
  t("Glenview", "Cook County", "Landscape design and build for Glenview homes, from a single patio to a complete outdoor space.",
    ["Outdoor kitchens and seating areas are planned with the patio around them.", "Fencing and screening are designed with the planting, not after it."],
    ["outdoor-kitchens-living", "hardscaping", "fencing-privacy"]),
  t("Skokie", "Cook County", "Patios, walkways, fences and planting for Skokie homes, designed and built by one team.",
    ["Compact yards benefit from a plan that makes every part of the space usable.", "Concrete replacement and new walkways are common starting points."],
    ["hardscaping", "fencing-privacy", "landscape-installation"]),
];

export const findTown = (slug: string) => townDetails.find((x) => x.slug === slug);
