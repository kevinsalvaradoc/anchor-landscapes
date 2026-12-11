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
  { label: "Our Work", href: "/projects" },
  { label: "Our Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Communities", href: "/service-areas" },
];

/** Main menu without "Our Work" until real projects exist (client brief: no empty proof sections). */
export const navFor = (hasProjects: boolean) => (hasProjects ? nav : nav.filter((n) => n.href !== "/projects"));

export type SitePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Stock or old-site image standing in until Kevin sends real project photos. */
  placeholder?: boolean;
};

/** About section on the homepage (client homepage reference, 7 Dec 2026). */
/** Final revisions (10 Dec 2026). */
export const homeIntro =
  "We bring thoughtful design, quality craftsmanship and dedicated project management together under one team.";

export const hero = {
  // Client brief, 5 Dec 2026.
  // Client homepage reference, 7 Dec 2026.
  headline: "Exceptional Outdoor Living. Thoughtfully Designed.",
  sub: "From beautiful garden retreats to complete outdoor transformations, we create spaces inspired by your home and the way you live.",
  plan: {
    src: "/images/placeholder/hero-plan.webp",
    alt: "Pencil drawing of a pergola over a backyard deck with dining table and planters",
    width: 2400,
    height: 1600,
    placeholder: true,
  } satisfies SitePhoto,
  // Client-supplied illustration (10 Dec 2026); never presented as an Anchor project.
  built: {
    src: "/images/supplied/pergola-pool-terrace-fireplace.webp",
    alt: "Stone terrace at golden hour with a timber pergola, outdoor fireplace, lounge seating and a pool",
    width: 1672,
    height: 941,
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
    summary: "Complete outdoor transformations, brought together by one dedicated team.",
    subServices: [sub("landscape-design-build", "complete-backyard-renovations", "Complete Backyard Renovations")],
    photo: { src: "/images/supplied/pergola-dining-terrace.webp", alt: "Backyard terrace with a timber pergola over an outdoor dining table, stone fireplace, lawn and hydrangeas", width: 1672, height: 941, placeholder: true },
  },
  {
    code: "L-2",
    title: "Landscape Installation",
    slug: "landscape-installation",
    href: "/landscape-installation",
    summary: "Thoughtfully selected planting, lawns and grading that bring your outdoor space to life.",
    subServices: [
      sub("landscape-installation", "planting-garden-installation", "Planting & Garden Installation"),
      sub("landscape-installation", "sod-installation", "Sod Installation"),
      sub("landscape-installation", "artificial-turf-installation", "Artificial Turf Installation"),
      sub("landscape-installation", "grading-leveling", "Grading & Leveling"),
    ],
    photo: { src: "/images/supplied/front-entry-walkway-garden.webp", alt: "Curving stone walkway through layered garden beds and a fresh lawn to a stone house entry", width: 1672, height: 941, placeholder: true },
  },
  {
    code: "L-3",
    title: "Hardscaping",
    slug: "hardscaping",
    href: "/hardscaping",
    summary: "Timeless patios, driveways, walkways and stonework that complement your home.",
    subServices: [
      sub("hardscaping", "paver-patio-installation", "Paver Patio Installation"),
      sub("hardscaping", "paver-driveway-installation", "Paver Driveway Installation"),
      sub("hardscaping", "retaining-wall-installation", "Retaining Wall Installation"),
      sub("hardscaping", "walkway-installation", "Walkway Installation"),
      sub("hardscaping", "concrete-installation-replacement", "Concrete Installation & Replacement"),
    ],
    photo: { src: "/images/supplied/stone-terrace-fire-pit.webp", alt: "Wide stone terrace with steps, a round fire pit, seat walls and planted edges at dusk", width: 1672, height: 941, placeholder: true },
  },
  {
    code: "L-4",
    title: "Fencing & Privacy",
    slug: "fencing-privacy",
    href: "/fencing-privacy",
    summary: "Beautiful fencing and privacy solutions that complement your home and garden.",
    subServices: [sub("fencing-privacy", "fence-installation", "Fence Installation")],
    photo: { src: "/images/supplied/cedar-privacy-fence.webp", alt: "Horizontal cedar privacy fence behind a garden of hydrangeas, grasses and evergreens", width: 1672, height: 941, placeholder: true },
  },
  {
    code: "L-5",
    title: "Decks & Porches",
    slug: "decks-porches",
    href: "/decks-porches",
    summary: "Inviting outdoor extensions of your home, designed for everyday living.",
    subServices: [sub("decks-porches", "deck-installation", "Deck Installation")],
    photo: { src: "/images/supplied/covered-porch-deck.webp", alt: "Covered deck with dark railings, wide stairs and lounge seating beside a stone house", width: 1672, height: 941, placeholder: true },
  },
  {
    code: "L-6",
    title: "Pergolas & Cabanas",
    slug: "pergolas-cabanas",
    href: "/pergolas-cabanas",
    summary: "Beautiful outdoor structures that bring shade, comfort and character to your landscape.",
    subServices: [],
    photo: { src: "/images/placeholder/pergolas.webp", alt: "White pergola beside green hedges in late sun", width: 1600, height: 2400, placeholder: true },
  },
  {
    code: "L-7",
    title: "Outdoor Kitchens & Living",
    slug: "outdoor-kitchens-living",
    href: "/outdoor-kitchens-living",
    summary: "Inviting outdoor kitchens, fire features and gathering spaces designed for the way you entertain.",
    subServices: [],
    photo: { src: "/images/supplied/outdoor-kitchen-fireplace.webp", alt: "Covered outdoor kitchen with a stone island, grill, bar seating and a fireplace at dusk", width: 1672, height: 941, placeholder: true },
  },
];

// Five steps, wording from the final revisions (10 Dec 2026). No fixed durations or unlimited revisions.
export const processSteps = [
  { title: "Discover", body: "We begin with your vision, project goals and property. After reviewing your inquiry, we arrange the appropriate consultation." },
  { title: "Design", body: "We develop the agreed design and material selections around your home and lifestyle." },
  { title: "Plan", body: "We finalize the scope, investment and anticipated schedule before construction begins." },
  { title: "Build", body: "Our team brings your approved design to life, managing construction, quality and communication." },
  { title: "Enjoy", body: "We review the completed project together and provide applicable care and warranty guidance." },
];

// Placeholder imagery per step until real project photos exist.
export const stepPhotos: SitePhoto[] = [
  { src: "/images/placeholder/garden-steps.webp", alt: "Stone garden steps rising through layered planting", width: 1600, height: 2400, placeholder: true },
  { src: "/images/placeholder/hero-plan.webp", alt: "Pencil drawing of a pergola over a backyard deck", width: 2400, height: 1600, placeholder: true },
  { src: "/images/placeholder/brick-terrace.webp", alt: "Brick home with a paver terrace, seat walls and a fire pit", width: 2400, height: 1600, placeholder: true },
  { src: "/images/placeholder/evening-firepit.webp", alt: "Fire pit glowing against a stone wall at night", width: 1600, height: 2400, placeholder: true },
  { src: "/images/placeholder/evening-garden.webp", alt: "Stone house and garden at dusk with string lights over an outdoor dining table", width: 2400, height: 1800, placeholder: true },
];

/** Trust strip under the hero (final revisions, 10 Dec 2026). No unverified badges. */
export const trustPoints = [
  { title: "Integrated", body: "Design & Build" },
  { title: "Dedicated Project", body: "Management" },
  { title: "Quality", body: "Craftsmanship" },
  { title: "Personalized", body: "Service" },
];

/** About Anchor and "The Standards Behind Our Work" (Kevin, 10 Dec 2026). */
export const whyAnchor = {
  heading: "Beautiful Spaces. Built with Purpose.",
  points: [
    { title: "Thoughtful Design", body: "Every project begins with understanding your home, vision and lifestyle." },
    { title: "Exceptional Craftsmanship", body: "Specialized expertise and attention to the details that matter." },
    { title: "Complete Project Management", body: "One dedicated team handling every stage of your project." },
    { title: "Personalized Service", body: "Clear communication, transparency and personal accountability." },
  ],
};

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
    question: "Do you design and build?",
    answer:
      "Yes. One dedicated team manages the agreed design and construction from concept to completion. Single-service projects may follow a simpler process, and design services and revisions depend on your agreement.",
  },
  {
    question: "Can you take on just one part, like a patio or a fence?",
    answer:
      "Yes. Many projects are a single patio, wall, deck or fence. Your proposal is tailored to the agreed scope, site conditions and materials.",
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
  /** Case-study fields (client brief); every one optional and hidden when empty. */
  vision?: string;
  approach?: string;
  result?: string;
  investmentRange?: string;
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

// Process page detail (final revisions, 10 Dec 2026). No fixed durations, no unlimited revisions, no in-house-only claims, no automatic site-visit promise.
export const processDetail = [
  { title: "Discover", body: "We begin with your vision, project goals and property. After reviewing your inquiry, we arrange the appropriate consultation and look at slopes, drainage, sun, access and what is worth keeping.", receive: "A clear sense of what is possible and how we would approach it." },
  { title: "Design", body: "We develop the agreed design and material selections around your home and lifestyle, and review them with you before anything is built.", receive: "Design deliverables and material selections, as agreed for your project." },
  { title: "Plan", body: "We finalize the scope, investment and anticipated schedule before construction begins. Your proposal is tailored to the agreed scope, site conditions and materials.", receive: "A written scope, investment and anticipated schedule." },
  { title: "Build", body: "Our team brings your approved design to life, managing construction, quality and communication, in the right order: removal, grading, base work, hardscape, structures and planting.", receive: "Regular updates from your project team." },
  { title: "Enjoy", body: "We review the completed project together and provide applicable care and warranty guidance.", receive: "A finished space, with care and warranty guidance." },
];
