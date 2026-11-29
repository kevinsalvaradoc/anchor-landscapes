// Draft copy for category and service pages. Kevin may replace any of it; it
// is seeded into Payload with the rest of the content. No prices, durations,
// warranties or credentials here until Kevin confirms them.
import type { Faq } from "./site";

export type CategoryDetail = {
  slug: string;
  intro: string[];
  included: { title: string; body: string }[];
  considerations: { title: string; body: string }[];
  faqs: Faq[];
};

export type ServiceDetail = {
  category: string;
  slug: string;
  title: string;
  summary: string;
  intro: string[];
  scope: string[];
  materials: string[];
  costFactors: string[];
  faqs: Faq[];
  related: string[]; // other service slugs, "category/slug"
};

export const categoryDetails: Record<string, CategoryDetail> = {
  "landscape-design-build": {
    slug: "landscape-design-build",
    intro: [
      "A complete outdoor project has a lot of moving parts: grading, drainage, stone, structures, planting and lighting. When one team draws all of it and the same team builds it, nothing gets lost between the plan and the yard.",
      "We start with how you want to use the space, draw it to scale, agree the materials with you, and then build exactly what was drawn.",
    ],
    included: [
      { title: "Site walk and measurements", body: "We look at slopes, drainage, sun, access and what already works before anything is drawn." },
      { title: "Scaled design plan", body: "Layout, materials and planting on one drawing you can mark up and approve." },
      { title: "Material selection", body: "Pavers, stone, decking and plants chosen with you, with samples where it helps." },
      { title: "Written proposal", body: "A scope and price for exactly what is on the drawing." },
      { title: "Construction", body: "Base work, hardscape, structures and planting, built in the right order by one crew." },
      { title: "Final walkthrough", body: "We walk the finished space with you before the project is closed." },
    ],
    considerations: [
      { title: "Freeze and thaw", body: "Chicago winters move the ground. Base depth, compaction and drainage are planned for it from the start." },
      { title: "Phasing", body: "A larger design can be built in stages, so the first phase does not have to be torn up for the second." },
      { title: "Access", body: "Narrow side yards and finished lawns shape how equipment gets in and how the site is protected." },
    ],
    faqs: [
      { question: "Can you build from a design someone else drew?", answer: "Yes. Bring the plan to the consultation and we will review it with you before quoting." },
      { question: "Can a design be built in phases?", answer: "Yes. We plan the full design first, then agree which parts to build now and which later." },
      { question: "Do I need to know what I want before the consultation?", answer: "No. Photos of spaces you like and a sense of how you want to use the yard are enough to start." },
    ],
  },
  "landscape-installation": {
    slug: "landscape-installation",
    intro: [
      "Planting, lawn and grading are the living layer of a design. Done well, they make the hardscape feel settled; done badly, they are what fails first.",
      "We prepare the soil and grade before anything goes in, so water moves away from the house and new planting has a real chance to establish.",
    ],
    included: [
      { title: "Grading and soil preparation", body: "Shaping the ground so water drains away from the house and paved areas." },
      { title: "Planting and garden beds", body: "Trees, shrubs and perennials set out to the plan, at the right depth and spacing." },
      { title: "Sod", body: "New lawn laid on prepared, leveled soil." },
      { title: "Artificial turf", body: "Turf on a compacted, draining base for areas where grass struggles." },
    ],
    considerations: [
      { title: "Drainage first", body: "Most planting problems start with water. Grading is settled before beds and lawn go in." },
      { title: "Sun and soil", body: "Plant choices follow the light and soil each part of the yard actually has." },
      { title: "Establishment", body: "New planting and sod need regular water in the first weeks; we will tell you what to expect." },
    ],
    faqs: [
      { question: "Do you maintain the lawn and beds afterwards?", answer: "Anchor focuses on design and installation. We will give you care guidance for everything we plant." },
      { question: "Sod or artificial turf?", answer: "It depends on shade, traffic, pets and how much upkeep you want. We will go through the trade-offs for your yard." },
    ],
  },
  hardscaping: {
    slug: "hardscaping",
    intro: [
      "Patios, driveways, walkways and walls are the structure of the yard. What you see is the surface; what decides how long it lasts is the base underneath.",
      "We excavate, build and compact the base for Chicago freeze and thaw, then lay the surface you chose.",
    ],
    included: [
      { title: "Paver patios", body: "Outdoor rooms laid out around how you will use them." },
      { title: "Paver driveways", body: "Driveways built on a base for vehicle loads." },
      { title: "Retaining walls", body: "Walls that hold grade and create level space, with drainage behind them." },
      { title: "Walkways", body: "Paths that connect the house, patio and garden." },
      { title: "Concrete", body: "New concrete and replacement of cracked or sunken slabs." },
    ],
    considerations: [
      { title: "Base depth", body: "Excavation and base depth are set by what the surface will carry, from foot traffic to cars." },
      { title: "Drainage", body: "Pitch, edge restraint and wall drainage keep water from undermining the work." },
      { title: "Material", body: "Concrete pavers, natural stone and poured concrete each wear differently; we will compare them for your project." },
    ],
    faqs: [
      { question: "Pavers or poured concrete?", answer: "Pavers can be lifted and relaid if the ground moves; concrete costs less up front. We will compare both for your project." },
      { question: "Can you remove my old patio or driveway?", answer: "Yes. We can include removal and haul-away in the scope." },
    ],
  },
  "fencing-privacy": {
    slug: "fencing-privacy",
    intro: [
      "A fence sets the edge of the yard: privacy from neighbors, a safe space for kids and pets, and a backdrop for planting.",
      "We plan fencing and screening together with the rest of the landscape, so the line, height and gates work with the garden rather than against it.",
    ],
    included: [
      { title: "Privacy fences", body: "Full-height fencing for screened, private yards." },
      { title: "Gates", body: "Walk and drive gates sized and hung to swing cleanly." },
      { title: "Planted screening", body: "Hedges and layered planting where a softer edge works better than a fence." },
    ],
    considerations: [
      { title: "Property lines", body: "Fences go on your side of the line. A survey helps where the line is unclear." },
      { title: "Local rules", body: "Height and style limits vary by town and HOA. We will check what applies before you commit." },
      { title: "Frost depth", body: "Posts are set deep enough that frost does not heave them out of line." },
    ],
    faqs: [
      { question: "Do I need a survey?", answer: "Not always, but if you are unsure where the property line is, a survey avoids problems later." },
      { question: "Fence or hedge?", answer: "A fence gives privacy on day one; a hedge takes time but softens the edge. Many yards use both." },
    ],
  },
  "decks-porches": {
    slug: "decks-porches",
    intro: [
      "A deck or porch is where the house meets the garden. It should feel like part of both.",
      "We design decks and porches with the steps, railings and planting around them, so the transition from inside to outside is easy.",
    ],
    included: [
      { title: "Composite decks", body: "Low-maintenance decking that does not need staining." },
      { title: "Porches", body: "Covered and open porches that extend the house." },
      { title: "Steps and railings", body: "Safe, comfortable steps and railings that suit the house." },
    ],
    considerations: [
      { title: "Height and access", body: "Deck height decides how many steps, whether railings are required and how it meets the patio." },
      { title: "Framing", body: "The framing under the boards decides how the deck feels and how long it lasts." },
      { title: "Permits", body: "Many towns require a permit for a deck. We will tell you what applies to yours." },
    ],
    faqs: [
      { question: "Composite or wood?", answer: "Composite needs less upkeep; wood costs less and can be refinished. We will go through both with you." },
      { question: "Can you replace the boards on my existing deck?", answer: "Sometimes. If the framing is sound, resurfacing can work. We will check it at the consultation." },
    ],
  },
  "pergolas-cabanas": {
    slug: "pergolas-cabanas",
    intro: [
      "A pergola or cabana turns an open patio into a room: shade in July, a frame for lights and a place to gather.",
      "We size and place the structure with the patio and planting around it, so it feels designed in, not added on.",
    ],
    included: [
      { title: "Pergolas", body: "Open-roof shade structures over patios and decks." },
      { title: "Cabanas", body: "Covered structures for lounging, dining or pool-side shade." },
      { title: "Footings", body: "Footings set below frost depth so the structure stays plumb." },
    ],
    considerations: [
      { title: "Orientation", body: "Sun angle decides where shade falls and how the structure should face." },
      { title: "Material", body: "Cedar, painted wood and aluminum each look and age differently." },
      { title: "Lighting and power", body: "Plan lights, fans and outlets before construction, not after." },
    ],
    faqs: [
      { question: "Can a pergola go on an existing patio?", answer: "Often, depending on the patio's base and where posts can be anchored. We will check it on site." },
    ],
  },
  "outdoor-kitchens-living": {
    slug: "outdoor-kitchens-living",
    intro: [
      "Outdoor kitchens, fire features and seating areas are where evenings happen. They work when cooking, eating and sitting are planned as one space.",
      "We lay out the kitchen, fire and seating with the patio around them, and plan gas, power and water before the stone goes down.",
    ],
    included: [
      { title: "Outdoor kitchens", body: "Grill islands, counters and storage built for outdoor use." },
      { title: "Fire features", body: "Fire pits and fireplaces placed for seating and safety." },
      { title: "Seating areas", body: "Built-in seating and seat walls around the patio." },
    ],
    considerations: [
      { title: "Utilities", body: "Gas, electrical and water lines are planned before construction starts." },
      { title: "Wind and smoke", body: "Fire and grill placement follows the prevailing wind and the house." },
      { title: "Winter", body: "Materials and appliances are chosen to handle Chicago winters." },
    ],
    faqs: [
      { question: "Do you install the appliances?", answer: "We build the kitchen structure for the appliances you choose. We will go through the details at the consultation." },
    ],
  },
};

const svc = (
  category: string,
  slug: string,
  title: string,
  d: Omit<ServiceDetail, "category" | "slug" | "title">,
): ServiceDetail => ({ category, slug, title, ...d });

export const serviceDetails: ServiceDetail[] = [
  svc("landscape-design-build", "complete-backyard-renovations", "Complete Backyard Renovations", {
    summary: "A full backyard rebuilt around how you want to live outside, from grading to the last plant.",
    intro: [
      "A complete renovation starts from the ground: how water moves, where the sun falls and how you want to use the space. Patio, walls, structures, planting and lighting are then drawn as one plan.",
      "Because the same team designs and builds it, the plan is built the way it was drawn.",
    ],
    scope: ["Site walk and measurements", "Scaled design plan", "Demolition and removal", "Grading and drainage", "Hardscape and structures", "Planting and lighting", "Final walkthrough"],
    materials: ["Concrete and natural stone pavers", "Retaining wall block and natural stone", "Composite decking and cedar", "Trees, shrubs and perennials"],
    costFactors: ["Size of the yard and how much is changing", "Removal of existing features", "Grading and drainage work", "Materials chosen", "Structures, kitchens and lighting"],
    faqs: [
      { question: "Can I live at home during the work?", answer: "Yes. We plan access and site protection so the house stays usable." },
      { question: "Can a renovation be split into phases?", answer: "Yes. We design the whole yard first, then agree what to build now and what later." },
    ],
    related: ["hardscaping/paver-patio-installation", "hardscaping/retaining-wall-installation", "landscape-installation/planting-garden-installation"],
  }),
  svc("landscape-installation", "planting-garden-installation", "Planting & Garden Installation", {
    summary: "Trees, shrubs and perennials chosen for your light and soil, and planted to the plan.",
    intro: ["Good planting starts with the conditions: sun, shade, soil and water. We choose plants that suit each part of the yard and set them out to the plan, with room to grow."],
    scope: ["Bed layout and edging", "Soil preparation", "Tree, shrub and perennial planting", "Mulch", "Care guidance"],
    materials: ["Trees and shrubs", "Perennials and grasses", "Garden soil and compost", "Mulch"],
    costFactors: ["Number and size of plants", "Soil preparation needed", "Bed size and edging"],
    faqs: [{ question: "Will you choose the plants?", answer: "We propose a planting plan for your light and soil, and adjust it with you." }],
    related: ["landscape-installation/sod-installation", "landscape-installation/grading-leveling"],
  }),
  svc("landscape-installation", "sod-installation", "Sod Installation", {
    summary: "New lawn laid on graded, prepared soil so it roots evenly.",
    intro: ["Sod gives you a finished lawn in a day, but it only roots well on soil that has been graded, loosened and leveled first."],
    scope: ["Removal of old turf", "Grading and soil preparation", "Sod installation", "Watering guidance"],
    materials: ["Sod suited to sun or shade", "Topsoil"],
    costFactors: ["Lawn area", "Removal of existing lawn", "Grading and soil needed"],
    faqs: [{ question: "How soon can we walk on new sod?", answer: "Light use only until it roots. We will give you watering and use guidance on the day." }],
    related: ["landscape-installation/grading-leveling", "landscape-installation/artificial-turf-installation"],
  }),
  svc("landscape-installation", "artificial-turf-installation", "Artificial Turf Installation", {
    summary: "Turf on a compacted, draining base for shade, pets and high-traffic areas.",
    intro: ["Artificial turf works where grass struggles: deep shade, heavy use and dog runs. How it looks after a few winters depends on the base and drainage underneath."],
    scope: ["Excavation", "Compacted draining base", "Turf and infill installation", "Edge restraint"],
    materials: ["Artificial turf", "Crushed stone base", "Infill"],
    costFactors: ["Area", "Excavation and base depth", "Turf product chosen"],
    faqs: [{ question: "Is turf good for dogs?", answer: "Yes, with a base that drains well. We will recommend a product suited to pets." }],
    related: ["landscape-installation/sod-installation", "hardscaping/paver-patio-installation"],
  }),
  svc("landscape-installation", "grading-leveling", "Grading & Leveling", {
    summary: "Reshaping the ground so water drains away from the house and the yard is usable.",
    intro: ["Standing water, soggy lawns and wet basements often start with grade. We reshape the ground so water moves where it should before anything is built on top."],
    scope: ["Site assessment", "Cut and fill", "Fine grading", "Drainage solutions where needed"],
    materials: ["Fill and topsoil", "Drainage stone and pipe where needed"],
    costFactors: ["Size of the area", "How much soil moves", "Drainage work required", "Access for equipment"],
    faqs: [{ question: "Will grading fix a wet yard?", answer: "Often, but some yards also need drainage. We will look at where the water comes from first." }],
    related: ["landscape-installation/sod-installation", "hardscaping/retaining-wall-installation"],
  }),
  svc("hardscaping", "paver-patio-installation", "Paver Patio Installation", {
    summary: "Patios laid out around how you will use them, on a base built for freeze and thaw.",
    intro: ["A patio is an outdoor room. We size it for the furniture and the way you will move through it, then build the base for Chicago winters before laying the pavers."],
    scope: ["Layout and design", "Excavation", "Compacted base", "Paver installation and edge restraint", "Joint sand"],
    materials: ["Concrete pavers", "Natural stone", "Permeable pavers"],
    costFactors: ["Patio size and shape", "Paver product", "Excavation and access", "Steps, walls and borders"],
    faqs: [{ question: "Can you add a fire pit or seat wall?", answer: "Yes. They are best planned with the patio so the base is built for them." }],
    related: ["hardscaping/retaining-wall-installation", "hardscaping/walkway-installation", "outdoor-kitchens-living"],
  }),
  svc("hardscaping", "paver-driveway-installation", "Paver Driveway Installation", {
    summary: "Driveways built on a deeper base for vehicle loads, finished in pavers.",
    intro: ["A driveway carries cars through every winter. We excavate and build the base for that load, then lay pavers that can be lifted and relaid if the ground ever moves."],
    scope: ["Removal of the old driveway", "Excavation", "Deep compacted base", "Paver installation", "Edge restraint"],
    materials: ["Driveway-rated concrete pavers", "Permeable pavers", "Natural stone borders"],
    costFactors: ["Driveway size", "Removal of the existing surface", "Paver product", "Drainage"],
    faqs: [{ question: "Can you remove my asphalt driveway?", answer: "Yes. We can include removal and haul-away in the scope." }],
    related: ["hardscaping/walkway-installation", "hardscaping/concrete-installation-replacement"],
  }),
  svc("hardscaping", "retaining-wall-installation", "Retaining Wall Installation", {
    summary: "Walls that hold grade and create level space, with drainage behind them.",
    intro: ["A retaining wall holds back soil and water. What keeps it straight is the footing, the drainage behind it and how it is tied back into the slope."],
    scope: ["Excavation and footing", "Wall construction", "Drainage aggregate and pipe", "Caps and finishing"],
    materials: ["Segmental wall block", "Natural stone", "Drainage stone and pipe"],
    costFactors: ["Wall height and length", "Material", "Access", "Engineering for taller walls"],
    faqs: [{ question: "Do taller walls need engineering?", answer: "Taller walls can need an engineered design. We will tell you if yours does." }],
    related: ["hardscaping/paver-patio-installation", "landscape-installation/grading-leveling"],
  }),
  svc("hardscaping", "walkway-installation", "Walkway Installation", {
    summary: "Paths that connect the house, patio and garden, built on a proper base.",
    intro: ["A good walkway feels obvious: it goes where people already walk, it is wide enough and it drains. We lay out the line with you, then build it on a compacted base."],
    scope: ["Layout", "Excavation and base", "Paver or stone installation", "Edging"],
    materials: ["Concrete pavers", "Natural stone and flagstone", "Stepping stones"],
    costFactors: ["Length and width", "Material", "Steps and grade changes"],
    faqs: [{ question: "Can a walkway match my patio?", answer: "Yes. Matching or complementing the patio material is usually the best choice." }],
    related: ["hardscaping/paver-patio-installation", "hardscaping/paver-driveway-installation"],
  }),
  svc("hardscaping", "concrete-installation-replacement", "Concrete Installation & Replacement", {
    summary: "New concrete and replacement of cracked, sunken or heaved slabs.",
    intro: ["Cracked and sunken concrete is usually a base or drainage problem. We remove the old slab, fix what is underneath and pour new concrete that drains away from the house."],
    scope: ["Removal of old concrete", "Base preparation", "Forming and reinforcement", "Pour and finish", "Control joints"],
    materials: ["Poured concrete", "Reinforcement", "Compacted base stone"],
    costFactors: ["Area", "Removal and haul-away", "Finish", "Access"],
    faqs: [{ question: "Why did my old concrete crack?", answer: "Usually a weak base, poor drainage or missing joints. We fix the cause, not just the surface." }],
    related: ["hardscaping/walkway-installation", "hardscaping/paver-driveway-installation"],
  }),
  svc("fencing-privacy", "fence-installation", "Fence Installation", {
    summary: "Fences and gates set below frost depth, on the right line and the right height.",
    intro: ["A fence should stay straight for years. That comes down to post depth, footings and a line agreed before the first hole is dug."],
    scope: ["Line and height planning", "Post setting below frost depth", "Panel or board installation", "Gates and hardware"],
    materials: ["Wood", "Vinyl", "Aluminum", "Composite"],
    costFactors: ["Length and height", "Material", "Number of gates", "Removal of old fence", "Ground conditions"],
    faqs: [{ question: "Which fence material lasts longest?", answer: "Vinyl, aluminum and composite need little upkeep; wood needs more but suits many homes. We will compare them for your yard." }],
    related: ["fencing-privacy", "landscape-installation/planting-garden-installation"],
  }),
  svc("decks-porches", "composite-deck-installation", "Composite Deck Installation", {
    summary: "Low-maintenance composite decks on framing built to last.",
    intro: ["Composite boards do not need staining, but the deck is only as good as the framing under it. We build the frame, footings and stairs properly, then lay the boards."],
    scope: ["Design and layout", "Footings and framing", "Composite decking", "Stairs and railings"],
    materials: ["Composite decking", "Pressure-treated framing", "Railing systems"],
    costFactors: ["Deck size and height", "Board product", "Railings and stairs", "Removal of an old deck"],
    faqs: [{ question: "How does composite handle winter?", answer: "Well, with correct spacing and framing. We follow the manufacturer's installation requirements." }],
    related: ["decks-porches", "pergolas-cabanas"],
  }),
];

export const findService = (category: string, slug: string) =>
  serviceDetails.find((s) => s.category === category && s.slug === slug);
