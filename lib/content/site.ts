// Typed content defaults. Payload content overrides these once the database is
// connected (see lib/cms.ts). Components never hard-code client copy.

export const site = {
  name: "Anchor Landscapes",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anchorlandscapes.com",
  phone: { display: "(773) 312-5445", href: "tel:+17733125445" },
  email: "support@anchorlandscapes.com",
  region: "Chicago North Shore",
  snowUrl: "https://alvaradosnowremoval.com",
  consultationHref: "/request-consultation",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Service Areas", href: "/service-areas" },
];

export type SitePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Stock or old-site image standing in until Kevin sends real project photos. */
  placeholder?: boolean;
};

/** Large statement under the hero. Placeholder wording until Kevin supplies his. */
export const homeIntro =
  "Anchor plans and builds complete outdoor spaces on Chicago's North Shore. One team takes your project from the first drawing to the final stone, so nothing gets lost between design and build.";

export const hero = {
  // Placeholder headline until Kevin supplies the final wording.
  headline: "Drawn for your yard. Built by the same team.",
  sub: "Anchor designs your outdoor space and builds it, from the first plan to the final stone.",
  plan: {
    src: "/images/placeholder/hero-plan.webp",
    alt: "Pencil drawing of a pergola over a backyard deck with dining table and planters",
    width: 2400,
    height: 1600,
    placeholder: true,
  } satisfies SitePhoto,
  built: {
    src: "/images/placeholder/hero-built.webp",
    alt: "Pergola over a backyard deck with an outdoor dining table, planters and a lawn",
    width: 2400,
    height: 1600,
    placeholder: true,
  } satisfies SitePhoto,
};

export type SubService = { title: string; href: string };

export type ServiceCategory = {
  code: string;
  title: string;
  slug: string;
  href: string;
  summary: string;
  subServices: SubService[];
  photo?: SitePhoto;
};

const sub = (category: string, slug: string, title: string): SubService => ({
  title,
  href: `/${category}/${slug}`,
});

export const services: ServiceCategory[] = [
  {
    code: "L-1",
    title: "Landscape Design & Build",
    slug: "landscape-design-build",
    href: "/landscape-design-build",
    summary: "Complete front and backyard transformations, planned and built as one project.",
    subServices: [sub("landscape-design-build", "complete-backyard-renovations", "Complete Backyard Renovations")],
    photo: { src: "/images/placeholder/design-build.webp", alt: "Curved paved seating area with stone steps set into planting", width: 1600, height: 2400, placeholder: true },
  },
  {
    code: "L-2",
    title: "Landscape Installation",
    slug: "landscape-installation",
    href: "/landscape-installation",
    summary: "Planting, sod, turf and grading that give the design its living layer.",
    subServices: [
      sub("landscape-installation", "planting-garden-installation", "Planting & Garden Installation"),
      sub("landscape-installation", "sod-installation", "Sod Installation"),
      sub("landscape-installation", "artificial-turf-installation", "Artificial Turf Installation"),
      sub("landscape-installation", "grading-leveling", "Grading & Leveling"),
    ],
    photo: { src: "/images/placeholder/installation.webp", alt: "Terraced planting beds above a level lawn", width: 2400, height: 1800, placeholder: true },
  },
  {
    code: "L-3",
    title: "Hardscaping",
    slug: "hardscaping",
    href: "/hardscaping",
    summary: "Patios, driveways, walkways, walls and concrete built on a proper base.",
    subServices: [
      sub("hardscaping", "paver-patio-installation", "Paver Patio Installation"),
      sub("hardscaping", "paver-driveway-installation", "Paver Driveway Installation"),
      sub("hardscaping", "retaining-wall-installation", "Retaining Wall Installation"),
      sub("hardscaping", "walkway-installation", "Walkway Installation"),
      sub("hardscaping", "concrete-installation-replacement", "Concrete Installation & Replacement"),
    ],
    photo: { src: "/images/placeholder/hardscaping.webp", alt: "Circular paver patio edged with a low stone wall", width: 2400, height: 1800, placeholder: true },
  },
  {
    code: "L-4",
    title: "Fencing & Privacy",
    slug: "fencing-privacy",
    href: "/fencing-privacy",
    summary: "Fences, gates and screening that give the yard its edges.",
    subServices: [sub("fencing-privacy", "fence-installation", "Fence Installation")],
    photo: { src: "/images/placeholder/fencing.webp", alt: "Cedar privacy fence with a lattice top and a matching gate", width: 2400, height: 1600, placeholder: true },
  },
  {
    code: "L-5",
    title: "Decks & Porches",
    slug: "decks-porches",
    href: "/decks-porches",
    summary: "Decks and porches that extend the house into the garden.",
    subServices: [sub("decks-porches", "composite-deck-installation", "Composite Deck Installation")],
    photo: { src: "/images/placeholder/decks.webp", alt: "Composite deck outside a house with sliding glass doors", width: 2400, height: 1600, placeholder: true },
  },
  {
    code: "L-6",
    title: "Pergolas & Cabanas",
    slug: "pergolas-cabanas",
    href: "/pergolas-cabanas",
    summary: "Shade structures that turn a patio into a room.",
    subServices: [],
    photo: { src: "/images/placeholder/pergolas.webp", alt: "White pergola beside green hedges in late sun", width: 1600, height: 2400, placeholder: true },
  },
  {
    code: "L-7",
    title: "Outdoor Kitchens & Living",
    slug: "outdoor-kitchens-living",
    href: "/outdoor-kitchens-living",
    summary: "Kitchens, fire and seating built for evenings outside.",
    subServices: [],
    photo: { src: "/images/placeholder/outdoor-kitchen.webp", alt: "Covered outdoor kitchen with a long bar counter and stools", width: 1920, height: 2400, placeholder: true },
  },
];

// Placeholder steps; Kevin to confirm the process wording.
export const processSteps = [
  { title: "Consultation", body: "We walk the property with you and talk through how you want to use it." },
  { title: "Design", body: "We draw the plan: layout, materials and planting, revised until it is right." },
  { title: "Proposal", body: "A written scope and price for exactly what was drawn." },
  { title: "Build", body: "The same team that drew it builds it, start to finish." },
  { title: "Walkthrough", body: "We walk the finished space with you before we call it done." },
];

export type Town = { name: string; slug: string; href: string };

// Proposed list from August; Kevin to confirm.
export const towns: Town[] = [
  "Winnetka",
  "Glencoe",
  "Lake Forest",
  "Highland Park",
  "Evanston",
  "Wilmette",
  "Kenilworth",
  "Northbrook",
  "Glenview",
  "Skokie",
].map((name) => {
  const slug = `${name.toLowerCase().replace(/\s+/g, "-")}-il`;
  return { name, slug, href: `/service-areas/${slug}` };
});

export type Faq = { question: string; answer: string };

// Process-only answers. Nothing here states prices, timelines or credentials
// until Kevin confirms them.
export const homeFaqs: Faq[] = [
  {
    question: "Do you design the project, build it, or both?",
    answer:
      "Both. The same team draws the plan and builds it, so you have one point of contact from the first consultation to the final walkthrough.",
  },
  {
    question: "Can you take on just one part, like a patio or a fence?",
    answer:
      "Yes. Many projects are a single patio, wall, deck or fence. We still start with a consultation and a drawing so it fits the rest of the yard.",
  },
  {
    question: "Which areas do you work in?",
    answer: "Chicago's North Shore and nearby suburbs. See Service Areas for the towns we cover.",
  },
  {
    question: "Do you offer lawn maintenance or snow removal?",
    answer:
      "Anchor focuses on design and installation. For snow and ice management, see our separate snow business, Alvarado Snow Removal.",
  },
  {
    question: "What should I have ready for the consultation?",
    answer:
      "Your address, the kind of project you have in mind, a rough budget and timeline, and any photos of the property or ideas you like.",
  },
];

// ---- Data-gated content: sections render only when these hold real entries ----

export type Testimonial = { quote: string; name: string; town?: string };

export type ProjectSummary = {
  slug: string;
  title: string;
  town: string;
  /** Service category slugs, used for filtering and linking. */
  services: string[];
  before?: SitePhoto;
  after: SitePhoto;
  completed?: string; // e.g. "June 2026"
  duration?: string;
  scope?: string;
  materials?: string[];
  challenges?: string;
  story?: string[];
  plan?: SitePhoto;
  pairs?: { before: SitePhoto; after: SitePhoto; caption?: string }[];
  gallery?: SitePhoto[];
  testimonial?: Testimonial;
  featured?: boolean;
};

/** Real Anchor projects only. Never put stock photos here. */
export const projects: ProjectSummary[] = [];

/** Real, verified reviews only, with the customer's permission. */
export const testimonials: Testimonial[] = [];

export type Leader = { name: string; role: string; bio: string };

/** Leadership bios. Empty until Kevin confirms names and supplies wording. */
export const leadership: Leader[] = [];

// Process page detail. Placeholder wording; Kevin to confirm.
export const processDetail = [
  { title: "Consultation", body: "We meet at the property, walk it with you and listen to how you want to use the space. We look at slopes, drainage, sun, access and what is worth keeping.", receive: "A clear sense of what is possible and how we would approach it." },
  { title: "Design", body: "We draw the plan to scale: layout, materials, planting and lighting. You mark it up, we revise it, and nothing is built until you are happy with the drawing.", receive: "A scaled design plan and material selections." },
  { title: "Proposal", body: "The proposal is written from the drawing, so the scope and price cover exactly what will be built. If anything changes, it changes on paper first.", receive: "A written scope and price." },
  { title: "Build", body: "The same team that drew the plan builds it, in the right order: removal, grading, base work, hardscape, structures, planting. You have one point of contact throughout.", receive: "Regular updates from one point of contact." },
  { title: "Walkthrough", body: "When the work is finished we walk the space with you, go over care for anything planted and make sure it matches the plan.", receive: "A finished space that matches the drawing, and care guidance." },
];
