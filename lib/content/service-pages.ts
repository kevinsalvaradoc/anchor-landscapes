// Copy for category and service pages, revised to the final page-by-page
// revisions (10 Dec 2026). Seeded into Payload with the rest of the content.
// No prices, durations, warranty terms or credentials until Kevin confirms them.
import type { Faq, SitePhoto } from "./site";

/** Homeowner benefits (client brief): what the finished work gives you, before construction detail. */
export type Benefit = { title: string; body: string };

export type CategoryDetail = {
  slug: string;
  intro: string[];
  benefits?: Benefit[];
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
  benefits?: Benefit[];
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
      "A complete outdoor project has a lot of moving parts: grading, drainage, stone, structures, planting and lighting. When one team designs it and manages the construction, nothing gets lost between the plan and the yard.",
      "We start with how you want to use the space, draw it to scale, agree the materials with you, and then manage construction so the result matches what was drawn.",
    ],
    benefits: [
      { title: "A yard that works together", body: "Patio, planting, lighting and paths are planned on one drawing, so every part of the yard fits how your household lives." },
      { title: "Room for every occasion", body: "Space to host a summer dinner, a quiet corner for morning coffee and open lawn where the kids can play." },
      { title: "One dedicated team", body: "Our team manages your project from design to completion, from the first site walk to the final walkthrough." },
    ],
    included: [
      { title: "Site walk and measurements", body: "We look at slopes, drainage, sun, access and what already works before anything is drawn." },
      { title: "Design plan", body: "Layout, materials and planting, with design deliverables matched to the agreed scope." },
      { title: "Material selection", body: "Pavers, stone, decking and plants chosen with you, with samples where it helps." },
      { title: "Written proposal", body: "Your proposal is tailored to the agreed scope, site conditions and materials." },
      { title: "Construction", body: "Our team manages every phase of construction, from site preparation to finishing details." },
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
      { question: "Do I need a permit for a landscape project?", answer: "It depends on the work and the village. Permit rules differ across North Shore towns, and Anchor confirms what your project needs before construction is scheduled." },
    ],
  },
  "landscape-installation": {
    slug: "landscape-installation",
    intro: [
      "Planting, lawn and grading bring a design to life. Done well, they make the hardscape feel settled and the yard feel finished.",
      "We prepare the soil and grade before anything goes in, so water moves away from the house and new planting has a real chance to establish.",
    ],
    benefits: [
      { title: "A yard that feels finished", body: "Settled beds, healthy lawn and well-placed trees make the house and hardscape look like they belong together." },
      { title: "More usable ground", body: "Grading planned for your site helps direct water away from the house, so the lawn is more usable after rain." },
      { title: "Healthy, established planting", body: "Soil prepared before anything goes in gives trees, shrubs and lawn a better start, so they fill in and look settled." },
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
      { title: "Establishment", body: "New planting and sod need regular water while they establish, and we explain what to expect for your yard." },
    ],
    faqs: [
      { question: "Do you maintain the lawn and beds afterwards?", answer: "Anchor focuses on design and installation. We will give you care guidance for everything we plant." },
      { question: "Sod or artificial turf?", answer: "It depends on shade, traffic, pets and how much upkeep you want. We will go through the trade-offs for your yard." },
      { question: "Can you plant around my mature trees?", answer: "Yes. We plan beds and grading to protect the root zones of established trees, and choose plants that tolerate the shade and dry soil under them." },
      { question: "Can planting be added after a patio or wall is built?", answer: "Yes, though it works best when planting is planned with the hardscape so beds and soil are in the right places. We can design both together and build them in the order that suits you." },
    ],
  },
  hardscaping: {
    slug: "hardscaping",
    intro: [
      "Patios, driveways, walkways and walls are the structure of the yard. What you see is the surface; what decides how long it lasts is the base underneath.",
      "We excavate, build and compact the base for Chicago freeze and thaw, then lay the surface you chose.",
    ],
    benefits: [
      { title: "Outdoor rooms you use", body: "Patios, walls and walkways give you level, solid ground for dining, lounging and gathering, close to the house." },
      { title: "Lasting curb appeal", body: "A well-laid driveway or front walk gives the house a clean, welcoming approach, built on a base planned for Chicago winters." },
      { title: "Comfortable footing", body: "Even surfaces and well-built steps make it easier for guests, kids and older family members to move around the yard." },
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
      { question: "Can hardscaping work on a sloped yard?", answer: "Yes. Retaining walls and steps can turn a slope into level terraces for a patio, lawn or garden, with drainage planned behind every wall." },
      { question: "How do I take care of a new patio or driveway?", answer: "Sweep and rinse it, refill joint sand if it washes out, and keep metal plow edges off pavers. We give you care guidance when the project is finished." },
    ],
  },
  "fencing-privacy": {
    slug: "fencing-privacy",
    intro: [
      "A fence sets the edge of the yard: privacy from neighbors, a defined space for kids and pets, and a backdrop for planting.",
      "We plan fencing and screening together with the rest of the landscape, so the line, height and gates work with the garden rather than against it.",
    ],
    benefits: [
      { title: "Privacy where you want it", body: "Screening around the patio and pool lets you relax and entertain without feeling on view to the street or neighbors." },
      { title: "Fencing and planting together", body: "Pairing fence lines with hedges and layered planting gives a softer, greener edge than a bare fence on its own." },
      { title: "A backdrop for the garden", body: "A well-chosen fence gives planting a clean line to grow against and frames the yard from inside the house." },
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
      { question: "Can a fence work with my existing trees?", answer: "Usually. We adjust the line and post locations around large roots, and talk through where a planted screen may suit better than fence panels." },
      { question: "Can fencing be combined with other yard work?", answer: "Yes. Fences are often planned with patios, planting and grading so lines, gates and paths work together, and the fence is usually built after heavy equipment has left the yard." },
    ],
  },
  "decks-porches": {
    slug: "decks-porches",
    intro: [
      "A deck or porch is where the house meets the garden. It should feel like part of both.",
      "We design decks and porches with the steps, railings and planting around them, so the transition from inside to outside is easy.",
    ],
    benefits: [
      { title: "Outdoor living off the kitchen", body: "A deck at door height gives you a place to grill, eat and sit outside, just steps from the kitchen." },
      { title: "Easy steps to the garden", body: "Well-placed stairs and landings connect the deck to the lawn and patio, so the yard feels like one space." },
      { title: "A front porch to enjoy", body: "A covered porch gives you a sheltered spot to sit outside in light rain and adds welcome character to the front of the house." },
    ],
    included: [
      { title: "Decks", body: "Composite, cedar and pressure-treated wood decks, designed around the house." },
      { title: "Porches", body: "Covered and open porches that extend the house." },
      { title: "Steps and railings", body: "Safe, comfortable steps and railings that suit the house." },
    ],
    considerations: [
      { title: "Height and access", body: "Deck height decides how many steps, whether railings are required and how it meets the patio." },
      { title: "Framing", body: "The framing under the boards decides how the deck feels and how long it lasts." },
      { title: "Permits", body: "Many villages require a permit for a deck. Rules vary, so Anchor confirms what your project needs before construction is scheduled." },
      { title: "Resurfacing", body: "New boards can only go on existing framing that is sound and built to current requirements, so the framing is inspected first." },
    ],
    faqs: [
      { question: "Composite, cedar or pressure-treated wood?", answer: "Composite needs the least upkeep, cedar offers natural wood tones, and pressure-treated wood is the most cost-effective. We compare appearance, upkeep, cost and product warranties for your deck." },
      { question: "Can you replace the boards on my existing deck?", answer: "Sometimes. Resurfacing only works when the framing is sound and meets current requirements, so we inspect it before recommending it." },
      { question: "Can a deck connect to a patio below?", answer: "Yes. Steps, landings and planting can tie a raised deck to a ground-level patio, so the two work as one outdoor area." },
      { question: "How do I get started on a deck or porch?", answer: "Request a consultation. We review your inquiry, then discuss the house, the door heights and how you want to use the space before preparing a proposal." },
    ],
  },
  "pergolas-cabanas": {
    slug: "pergolas-cabanas",
    intro: [
      "A pergola or cabana turns an open patio into a room: shade in July, a frame for lights and a place to gather.",
      "We size and place the structure with the patio and planting around it, so it feels designed in, not added on.",
    ],
    benefits: [
      { title: "Shade on hot afternoons", body: "A pergola over the patio takes the edge off summer sun, so lunch and late afternoons outside stay comfortable." },
      { title: "An outdoor room with shape", body: "Posts and beams give an open patio a sense of enclosure, making it feel like a defined place to gather." },
      { title: "Evenings under the lights", body: "String lights, fixtures or a fan on the structure keep the space comfortable and inviting well after sunset." },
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
      { question: "Pergola or cabana?", answer: "A pergola gives filtered shade and an open feel; a cabana has a solid roof for full shade and shelter from light rain. The right choice depends on how you plan to use the space." },
      { question: "Can climbing plants grow on a pergola?", answer: "Yes. Vines such as clematis or climbing hydrangea can soften the structure, and we plan the planting beds and supports with the design." },
      { question: "Does a pergola need a permit?", answer: "Some villages require one for freestanding or attached structures. Anchor confirms what your project needs before construction is scheduled." },
    ],
  },
  "outdoor-kitchens-living": {
    slug: "outdoor-kitchens-living",
    intro: [
      "Outdoor kitchens, fire features and seating areas are where evenings happen. They work when cooking, eating and sitting are planned as one space.",
      "We lay out the kitchen, fire and seating with the patio around them, and plan gas, power and water before the stone goes down.",
    ],
    benefits: [
      { title: "Cook with your guests", body: "An outdoor kitchen keeps you at the party instead of running back and forth to the house while friends gather outside." },
      { title: "Longer evenings outdoors", body: "A fire pit or fireplace keeps the patio warm on cool spring and fall nights, so you use the yard more of the year." },
      { title: "Seating for everyone", body: "Built-in seat walls and benches give a crowd somewhere to sit without hauling extra chairs out of the garage." },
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
      { question: "Do you install the appliances?", answer: "We build the kitchen structure for the appliances you choose. Appliance and utility scope is set out in your proposal." },
      { question: "What materials hold up best for an outdoor kitchen?", answer: "Stone, masonry and weather-rated counters and cabinets handle freeze and thaw well. We go through options at the consultation and show samples where it helps." },
      { question: "Can an outdoor kitchen be added to an existing patio?", answer: "Sometimes. It depends on the patio's base, the space available and how gas, power and water can reach it, which we check on site." },
      { question: "Do I need a permit for a fire feature or gas line?", answer: "Gas, electrical and fire features often have village requirements. Anchor confirms what your project needs before construction is scheduled, and the utility connections are set out in your proposal." },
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
    summary: "Transform your backyard into a cohesive retreat for gathering, relaxing and everyday living.",
    intro: [
      "A complete renovation starts from the ground: how water moves, where the sun falls and how you want to use the space. Patio, walls, structures, planting and lighting are then drawn as one plan.",
      "Because one team manages the design and construction, the plan is built the way it was agreed. Larger renovations can be phased over more than one season.",
    ],
    benefits: [
      { title: "Built around your routine", body: "Dining, lounging, play and garden space are arranged around your daily routine and the way you like to host." },
      { title: "Everything fits together", body: "Patio, walls, planting and lighting are designed as one plan, so the finished yard looks considered rather than pieced together." },
      { title: "More usable ground", body: "Grading and drainage planning can make soggy or sloped areas more usable, depending on site conditions." },
    ],
    scope: ["Site walk and measurements", "Scaled design plan", "Demolition and removal", "Grading and drainage", "Hardscape and structures", "Planting and lighting", "Final walkthrough"],
    materials: ["Concrete and natural stone pavers", "Retaining wall block and natural stone", "Composite decking and cedar", "Trees, shrubs and perennials"],
    costFactors: ["Size of the yard and how much is changing", "Removal of existing features", "Grading and drainage work", "Materials chosen", "Structures, kitchens and lighting"],
    faqs: [
      { question: "Can I live at home during the work?", answer: "Yes. We plan access and site protection so the house stays usable." },
      { question: "Can a renovation be split into phases?", answer: "Yes. We design the whole yard first, then agree what to build now and what later." },
      { question: "How do you work around mature trees?", answer: "We note significant trees at the site walk and plan grading, footings and equipment access to protect their roots. Where a tree affects the layout, we talk through options with you." },
      { question: "How do I get started?", answer: "Request a consultation and share photos of spaces you like. We review your inquiry, then prepare a design and a proposal tailored to the agreed scope." },
    ],
    related: ["hardscaping/paver-patio-installation", "hardscaping/retaining-wall-installation", "landscape-installation/planting-garden-installation"],
  }),
  svc("landscape-installation", "planting-garden-installation", "Planting & Garden Installation", {
    summary: "Layered gardens and carefully selected planting that complement your home through the seasons.",
    intro: ["Good planting starts with the conditions: sun, shade, soil and water. We choose plants that suit each part of the yard and set them out to the plan, with room to grow."],
    benefits: [
      { title: "Color from spring to fall", body: "Layered perennials, shrubs and grasses keep something in bloom or in leaf across the whole growing season." },
      { title: "Privacy that grows", body: "Evergreens and layered shrubs screen views of neighbors and the street while giving birds and pollinators cover." },
      { title: "Easier beds to keep", body: "Plants matched to their spot need less fussing, and mulched, edged beds stay neat with less weeding." },
    ],
    scope: ["Bed layout and edging", "Soil preparation", "Tree, shrub and perennial planting", "Mulch", "Care guidance"],
    materials: ["Trees and shrubs", "Perennials and grasses", "Garden soil and compost", "Mulch"],
    costFactors: ["Number and size of plants", "Soil preparation needed", "Bed size and edging"],
    faqs: [
      { question: "Will you choose the plants?", answer: "We propose a planting plan for your light and soil, and adjust it with you." },
      { question: "Can you use native plants?", answer: "Yes. Native and adapted plants suit North Shore soils and support pollinators, and we can build a planting plan around them." },
      { question: "What can grow in deep shade under my trees?", answer: "More than most people expect: ferns, hostas, sedges and woodland perennials all handle shade. We plan planting to limit disturbance to tree roots." },
      { question: "How much care will new planting need?", answer: "New plants need regular watering while they establish, then less as they root in. We give you written care guidance for everything we plant." },
    ],
    related: ["landscape-installation/sod-installation", "landscape-installation/grading-leveling"],
  }),
  svc("landscape-installation", "sod-installation", "Sod Installation", {
    summary: "A fresh, inviting lawn installed on carefully prepared soil.",
    intro: ["Sod gives you a finished-looking lawn quickly, but it only roots well on soil that has been graded, loosened and leveled first. Timing depends on the size of the lawn and the preparation it needs."],
    benefits: [
      { title: "A finished look sooner", body: "Sod gives you full, even grass once it is laid, without the patchy stage of growing from seed. It still needs watering while it roots." },
      { title: "Space for play and games", body: "A level, well-rooted lawn gives kids and pets room to run and leaves open space for lawn games and gatherings." },
      { title: "Less bare soil", body: "Dense new turf helps hold prepared soil in place and covers bare, muddy patches." },
    ],
    scope: ["Removal of old turf", "Grading and soil preparation", "Sod installation", "Watering guidance"],
    materials: ["Sod suited to sun or shade", "Topsoil"],
    costFactors: ["Lawn area", "Removal of existing lawn", "Grading and soil needed"],
    faqs: [
      { question: "How soon can we walk on new sod?", answer: "Light use only until it roots. We will give you watering and use guidance on the day." },
      { question: "Will sod grow in shade?", answer: "Some sod blends handle partial shade, but deep shade under mature trees is hard for any grass. We may suggest planting beds or artificial turf for those areas instead." },
      { question: "Can sod go down on a sloped yard?", answer: "Yes, on moderate slopes, and sod holds soil better than seed on a grade. Steeper areas may suit a retaining wall or planting instead." },
      { question: "Can sod be laid with other work in the yard?", answer: "Yes, and it is usually laid last, after patios, walls and planting are in, so the new lawn is not damaged by construction." },
    ],
    related: ["landscape-installation/grading-leveling", "landscape-installation/artificial-turf-installation"],
  }),
  svc("landscape-installation", "artificial-turf-installation", "Artificial Turf Installation", {
    summary: "A practical, attractive alternative for spaces where natural grass struggles.",
    intro: ["Artificial turf works where grass struggles: deep shade, heavy use and dog runs. How it looks after a few winters depends on the base and drainage underneath."],
    benefits: [
      { title: "Green grass in the shade", body: "Turf stays even and green under mature trees and along north-facing sides where real grass thins out." },
      { title: "Made for active yards", body: "With a suitable product and a draining base, turf stands up to play and pet traffic better than thin grass. Pet areas need regular rinsing." },
      { title: "Less routine upkeep", body: "Turf needs no mowing or fertilizing. It still needs occasional brushing, rinsing and infill top-ups." },
    ],
    scope: ["Excavation", "Compacted draining base", "Turf and infill installation", "Edge restraint"],
    materials: ["Artificial turf", "Crushed stone base", "Infill"],
    costFactors: ["Area", "Excavation and base depth", "Turf product chosen"],
    faqs: [
      { question: "Is turf good for dogs?", answer: "Yes, with a base that drains well. We will recommend a product suited to pets." },
      { question: "Does artificial turf get hot in summer?", answer: "It can get warm in direct sun. Placement, product choice and shade from trees or a structure all help, and we will talk through options for your yard." },
      { question: "How do you clean turf used by pets?", answer: "Pick up waste as usual and rinse with a hose; the draining base lets water carry through. We can recommend an infill that helps control odor." },
      { question: "Can turf be installed next to a patio?", answer: "Yes. Turf can border a paver patio or fill a play area beside it, with edge restraint where the two meet so both stay neat." },
    ],
    related: ["landscape-installation/sod-installation", "hardscaping/paver-patio-installation"],
  }),
  svc("landscape-installation", "grading-leveling", "Grading & Leveling", {
    summary: "Thoughtful site preparation for a more usable outdoor space.",
    intro: ["Standing water and soggy lawns often start with grade. We assess the site, then reshape the ground to direct surface water before anything is built on top. Some drainage problems need more than grading, and we explain the limits for your property."],
    benefits: [
      { title: "Water heads the right way", body: "Ground that slopes away from the house helps direct surface water away from the foundation and reduce standing water on the lawn." },
      { title: "Level space to use", body: "Smoothing out a lumpy or sloped yard creates room for a patio, play area or lawn you can actually use." },
      { title: "Solid ground for later work", body: "Correct grade sets up patios, sod and planting to perform well, so every later project starts on solid ground." },
    ],
    scope: ["Site assessment", "Cut and fill", "Fine grading", "Drainage solutions where needed"],
    materials: ["Fill and topsoil", "Drainage stone and pipe where needed"],
    costFactors: ["Size of the area", "How much soil moves", "Drainage work required", "Access for equipment"],
    faqs: [
      { question: "Will grading fix a wet yard?", answer: "Often, but some yards also need drainage. We will look at where the water comes from first." },
      { question: "Can grading be done near large trees?", answer: "Carefully. Adding or removing soil over tree roots can harm the tree, so we plan grade changes around root zones and adjust the design where needed." },
      { question: "What if the water comes from a neighbor's yard?", answer: "We look at where the water comes from and design grading and drainage on your property to handle it. Where water crosses property lines, village rules may apply, and Anchor confirms what the project needs before construction is scheduled." },
      { question: "Should grading come before other projects?", answer: "Yes. Grading is usually the first step, so patios, lawns and planting go onto ground that already drains correctly." },
    ],
    related: ["landscape-installation/sod-installation", "hardscaping/retaining-wall-installation"],
  }),
  svc("hardscaping", "paver-patio-installation", "Paver Patio Installation", {
    summary: "Custom paver patios designed for relaxing, dining and entertaining.",
    intro: ["A patio is an outdoor room. We size it for the furniture and the way you will move through it, then build the base for Chicago winters before laying the pavers."],
    benefits: [
      { title: "Room to entertain", body: "A patio sized for your table and lounge seating gives you space to host dinners and summer parties outside." },
      { title: "A step from the kitchen", body: "Placed close to the back door, the patio becomes an easy everyday spot for coffee, meals and quiet evenings." },
      { title: "Built for Chicago winters", body: "Pavers are laid on a compacted base planned for freeze and thaw, and a single damaged paver can be lifted and replaced." },
    ],
    scope: ["Layout and design", "Excavation", "Compacted base", "Paver installation and edge restraint", "Joint sand"],
    materials: ["Concrete pavers", "Natural stone", "Permeable pavers"],
    costFactors: ["Patio size and shape", "Paver product", "Excavation and access", "Steps, walls and borders"],
    faqs: [
      { question: "Can you add a fire pit or seat wall?", answer: "Yes. They are best planned with the patio so the base is built for them." },
      { question: "Concrete pavers or natural stone?", answer: "Concrete pavers offer many colors and shapes and a consistent surface; natural stone such as bluestone or limestone has a more varied, classic look. We bring samples to help you compare." },
      { question: "Do permeable pavers make sense for my patio?", answer: "They can, especially where stormwater is a concern or a village limits hard surfaces. Permeable pavers let water drain through the joints into a stone base below." },
      { question: "How do I care for a paver patio?", answer: "Sweep it, rinse it, and top up the joint sand if it washes out. Sealing is optional and depends on the paver and the look you want." },
    ],
    related: ["hardscaping/retaining-wall-installation", "hardscaping/walkway-installation", "outdoor-kitchens-living"],
  }),
  svc("hardscaping", "paver-driveway-installation", "Paver Driveway Installation", {
    summary: "A refined arrival, designed to complement your home.",
    intro: ["A driveway carries cars through every winter. We excavate and build the base for that load, then lay pavers that can be lifted and relaid if the ground ever moves."],
    benefits: [
      { title: "A welcoming approach", body: "A paver driveway gives the front of the house a finished, tailored look that suits the architecture and the street." },
      { title: "Easier repairs", body: "Individual pavers can be lifted and reset if the ground moves, and a stained or damaged paver can be swapped out cleanly." },
      { title: "Room to park and turn", body: "A well-planned layout can add space for guests to park or turn around, keeping cars off the street." },
    ],
    scope: ["Removal of the old driveway", "Excavation", "Deep compacted base", "Paver installation", "Edge restraint"],
    materials: ["Driveway-rated concrete pavers", "Permeable pavers", "Natural stone borders"],
    costFactors: ["Driveway size", "Removal of the existing surface", "Paver product", "Drainage"],
    faqs: [
      { question: "Can you remove my asphalt driveway?", answer: "Yes. We can include removal and haul-away in the scope." },
      { question: "Will pavers handle snowplows and shovels?", answer: "Yes, with driveway-rated pavers and a proper edge restraint. A plow with a rubber or poly edge is kinder to the surface." },
      { question: "Can the driveway include a border or apron?", answer: "Yes. A contrasting border or a natural stone apron at the street is a common way to frame the driveway and tie it to the house." },
      { question: "Do I need a permit to replace my driveway?", answer: "Many North Shore villages have rules on driveway width, curb cuts and surface coverage. Anchor confirms what your project needs before construction is scheduled." },
    ],
    related: ["hardscaping/walkway-installation", "hardscaping/concrete-installation-replacement"],
  }),
  svc("hardscaping", "retaining-wall-installation", "Retaining Wall Installation", {
    summary: "Beautifully structured landscapes with more usable outdoor space.",
    intro: ["A retaining wall holds back soil and water. What keeps it straight is the footing, the drainage behind it and how it is tied back into the slope."],
    benefits: [
      { title: "Usable level ground", body: "A wall turns a sloped yard into flat terraces for a patio, lawn or garden you can actually use." },
      { title: "Seating and raised beds", body: "Lower walls double as extra seating around a patio and as raised planting beds that are easier to tend." },
      { title: "Cleaner edges between levels", body: "A retaining wall helps hold soil in place on a slope and gives the yard a clear, finished edge between levels." },
    ],
    scope: ["Excavation and footing", "Wall construction", "Drainage aggregate and pipe", "Caps and finishing"],
    materials: ["Segmental wall block", "Natural stone", "Drainage stone and pipe"],
    costFactors: ["Wall height and length", "Material", "Access", "Engineering for taller walls"],
    faqs: [
      { question: "Do taller walls need engineering?", answer: "Taller walls can need an engineered design. We will tell you if yours does." },
      { question: "Block or natural stone?", answer: "Segmental block is consistent and engineered for height; natural stone has a more traditional look and suits lower walls and garden terraces. We will show both for your site." },
      { question: "Can a retaining wall go near trees?", answer: "It can, but footings and excavation can damage roots. We set the wall line to protect established trees where possible and discuss the trade-offs if a tree is in the way." },
      { question: "Do I need a permit for a retaining wall?", answer: "Taller walls, and walls near property lines, often need a permit or an engineered design. Anchor confirms what your project needs before construction is scheduled." },
    ],
    related: ["hardscaping/paver-patio-installation", "landscape-installation/grading-leveling"],
  }),
  svc("hardscaping", "walkway-installation", "Walkway Installation", {
    summary: "Welcoming pathways that connect your home and garden.",
    intro: ["A good walkway feels obvious: it goes where people already walk, it is wide enough and it drains. We lay out the line with you, then build it on a compacted base."],
    benefits: [
      { title: "A welcoming front entry", body: "A wide, well-lit front walk gives guests a clear, comfortable way to the door and improves the look of the house." },
      { title: "Dry feet around the yard", body: "A firm path to the patio, garden or garage replaces worn grass and the muddy shortcuts everyone ends up taking." },
      { title: "Comfortable steps after dark", body: "Even surfaces, gentle steps and room for path lighting make the walk easier at night and in wet weather." },
    ],
    scope: ["Layout", "Excavation and base", "Paver or stone installation", "Edging"],
    materials: ["Concrete pavers", "Natural stone and flagstone", "Stepping stones"],
    costFactors: ["Length and width", "Material", "Steps and grade changes"],
    faqs: [
      { question: "Can a walkway match my patio?", answer: "Yes. Matching or complementing the patio material is usually the best choice." },
      { question: "Pavers, flagstone or stepping stones?", answer: "Pavers give a smooth, even surface for daily routes; flagstone and stepping stones suit garden paths with a more relaxed feel. The choice depends on where the path goes and how often it is used." },
      { question: "Can lighting be added along the walkway?", answer: "Yes. Path lights are easiest to plan with the walkway, so wiring can run under the base before it is laid." },
      { question: "Can a walkway handle a slope?", answer: "Yes. Steps, landings or a gentle grade can carry the path up a slope comfortably, and we design them to drain." },
    ],
    related: ["hardscaping/paver-patio-installation", "hardscaping/paver-driveway-installation"],
  }),
  svc("hardscaping", "concrete-installation-replacement", "Concrete Installation & Replacement", {
    summary: "Clean, durable concrete surfaces designed around your property.",
    intro: ["Cracked and sunken concrete is usually a base or drainage problem. We remove the old slab, prepare the base and pitch new concrete to drain away from the house, with drainage and base work planned for your site."],
    benefits: [
      { title: "Improved surface evenness", body: "Replacing heaved and sunken slabs improves the evenness of walks, stoops and patios." },
      { title: "A clean, refreshed look", body: "New concrete with neat joints and a fresh finish makes the front walk or patio look cared for again." },
      { title: "Water away from the house", body: "New slabs pitched away from the foundation help keep rain and snowmelt from pooling against the house." },
    ],
    scope: ["Removal of old concrete", "Base preparation", "Forming and reinforcement", "Pour and finish", "Control joints"],
    materials: ["Poured concrete", "Reinforcement", "Compacted base stone"],
    costFactors: ["Area", "Removal and haul-away", "Finish", "Access"],
    faqs: [
      { question: "Why did my old concrete crack?", answer: "Usually a weak base, poor drainage or missing joints. We fix the cause, not just the surface." },
      { question: "Can concrete be colored or stamped?", answer: "Yes, depending on the project. We go through finishes such as broom, exposed aggregate, color and stamping at the consultation." },
      { question: "Should I replace concrete or switch to pavers?", answer: "Both can work. Concrete suits simple, durable surfaces, and pavers suit areas where you want more pattern or easier spot repairs. We will compare them for your site." },
      { question: "How should I care for new concrete?", answer: "Keep heavy loads off it until it has cured, use de-icing salts sparingly, and consider a sealer to help it resist staining." },
    ],
    related: ["hardscaping/walkway-installation", "hardscaping/paver-driveway-installation"],
  }),
  svc("fencing-privacy", "fence-installation", "Fence Installation", {
    summary: "A beautifully defined outdoor space with privacy and character.",
    intro: ["A fence should stay straight for years. That comes down to post depth, footings and a line agreed before the first hole is dug."],
    benefits: [
      { title: "Relax without an audience", body: "A full-height fence blocks sightlines from the street and next door, so time on the patio feels private." },
      { title: "Room for kids and pets", body: "Solid panels and self-closing gates help keep children and dogs in the yard; how well a fence contains them depends on the design and the gates." },
      { title: "A finished boundary", body: "A straight, well-built fence gives the yard a clean edge and adds curb appeal from the street." },
    ],
    scope: ["Line and height planning", "Post setting below frost depth", "Panel or board installation", "Gates and hardware"],
    materials: ["Wood", "Vinyl", "Aluminum", "Composite"],
    costFactors: ["Length and height", "Material", "Number of gates", "Removal of old fence", "Ground conditions"],
    faqs: [
      { question: "Which fence material lasts longest?", answer: "Vinyl, aluminum and composite need little upkeep; wood needs more but suits many homes. We will compare them for your yard." },
      { question: "Which side of the fence faces out?", answer: "Many villages require the finished side to face neighbors and the street. We confirm the rule for your village and plan the design around it." },
      { question: "Can a fence be built on a slope?", answer: "Yes. Panels can step down the grade or follow it, depending on the material and the look you want." },
      { question: "Do I need a permit for a fence?", answer: "Most North Shore villages regulate fence height and placement, and many require a permit. Anchor confirms what your project needs before construction is scheduled." },
    ],
    related: ["fencing-privacy", "landscape-installation/planting-garden-installation"],
  }),
  svc("decks-porches", "deck-installation", "Deck Installation", {
    // Kevin, 10 Dec 2026: renamed from Composite Deck Installation; composite keywords kept below.
    summary: "Custom decks designed around your lifestyle, your home and the way you live outdoors.",
    intro: [
      "Create a beautiful extension of your home with a custom deck designed around your lifestyle, architectural style and material preferences. From the natural warmth of cedar to low-maintenance composite decking, our team handles your project from design to completion.",
      "Whichever boards you choose, the deck is only as good as the framing under it. We plan the footings, framing, stairs and railings with the deck, and inspect any existing framing before recommending resurfacing.",
    ],
    benefits: [
      { title: "Composite decking", body: "Refined appearance, low maintenance and a wide selection of colors and finishes. No sanding or staining; an occasional wash is usually enough." },
      { title: "Cedar decking", body: "Natural beauty, rich wood tones and timeless architectural appeal. Cedar needs periodic cleaning and sealing or staining to keep its color." },
      { title: "Pressure-treated wood decking", body: "A versatile, cost-effective option with customizable stains and finishes. Plan on regular sealing or staining to protect the boards." },
    ],
    scope: ["Design and layout", "Footings and framing", "Composite, cedar or pressure-treated decking", "Stairs and railings", "Framing inspection for resurfacing"],
    materials: ["Composite decking", "Cedar decking", "Pressure-treated wood decking", "Pressure-treated framing", "Railing systems"],
    costFactors: ["Deck size and height", "Decking material and product", "Railings and stairs", "Removal of an old deck", "Condition of existing framing"],
    faqs: [
      { question: "Which decking material is right for me?", answer: "Composite costs more up front and needs the least upkeep. Cedar has natural wood tones and needs periodic sealing or staining. Pressure-treated wood is the most cost-effective and needs regular care. We compare appearance, upkeep and cost for your deck." },
      { question: "What warranties apply to decking?", answer: "Warranties depend on the product and manufacturer. Composite boards often carry manufacturer warranties; wood decking warranties vary. The applicable warranties are set out in your proposal." },
      { question: "How does composite decking handle winter?", answer: "Well, with correct spacing and framing. We follow the manufacturer's installation requirements." },
      { question: "Can you replace the boards on my existing deck?", answer: "Sometimes. Resurfacing only works when the framing is sound and meets current requirements, so we inspect it first." },
      { question: "Do I need a permit for a new deck?", answer: "Most villages require one for a new deck. Anchor confirms what your project needs before construction is scheduled." },
    ],
    related: ["decks-porches", "pergolas-cabanas"],
  }),
];

export const findService = (category: string, slug: string) =>
  serviceDetails.find((s) => s.category === category && s.slug === slug);

/**
 * One service-specific hero photo per page (final revisions, 10 Dec 2026), so
 * pages don't repeat their category image. Illustrations only (placeholder),
 * never presented as Anchor work. Pages without an entry use the category photo.
 */
export const servicePhotos: Record<string, SitePhoto> = {
  "complete-backyard-renovations": { src: "/images/placeholder/evening-garden.webp", alt: "Stone house and garden at dusk with string lights over an outdoor dining table", width: 2400, height: 1800, placeholder: true },
  "planting-garden-installation": { src: "/images/placeholder/garden-steps.webp", alt: "Stone garden steps rising through layered planting", width: 1600, height: 2400, placeholder: true },
  "paver-patio-installation": { src: "/images/placeholder/brick-terrace.webp", alt: "Brick home with a paver terrace, seat walls and a fire pit", width: 2400, height: 1600, placeholder: true },
  "sod-installation": { src: "/images/stock/sod-installation.webp", alt: "Hands pressing a fresh strip of sod into place along the edge of a newly laid lawn", width: 2000, height: 1333, placeholder: true },
  "artificial-turf-installation": { src: "/images/stock/artificial-turf.webp", alt: "Artificial turf edged with river pebbles, set into a light paver patio beside stepping stones", width: 2000, height: 1334, placeholder: true },
  "grading-leveling": { src: "/images/stock/grading-leveling.webp", alt: "Backyard behind a brick home graded down to bare soil, with form boards staked out near the porch", width: 2000, height: 1333, placeholder: true },
  "paver-driveway-installation": { src: "/images/stock/paver-driveway.webp", alt: "Herringbone brick-paver driveway running beside a stone house to a detached garage", width: 2000, height: 1333, placeholder: true },
  "retaining-wall-installation": { src: "/images/stock/retaining-wall.webp", alt: "Two tiers of natural stone retaining wall holding planted terraces of perennials and grasses", width: 2000, height: 1333, placeholder: true },
  "concrete-installation-replacement": { src: "/images/stock/concrete.webp", alt: "New poured-concrete driveway with saw-cut control joints leading to a three-car garage", width: 2000, height: 1333, placeholder: true },
  "fence-installation": { src: "/images/stock/fence-gate.webp", alt: "Stained wooden double gate in a board fence, with galvanized strap hinges and a drop-bar latch", width: 2000, height: 1332, placeholder: true },
  "walkway-installation": { src: "/images/supplied/front-entry-walkway-garden.webp", alt: "Curving stone walkway through layered garden beds and a fresh lawn to a stone house entry", width: 1672, height: 941, placeholder: true },
  "deck-installation": { src: "/images/supplied/covered-porch-deck.webp", alt: "Covered deck with dark railings, wide stairs and lounge seating beside a stone house", width: 1672, height: 941, placeholder: true },
};

/** Photos for the three decking materials, shown only where an accurately labeled image exists. */
export const deckMaterialPhotos: Record<string, { src: string; alt: string }> = {
  "Composite decking": { src: "/images/placeholder/decks.webp", alt: "Composite deck outside a house with sliding glass doors" },
  "Cedar decking": { src: "/images/stock/cedar-deck.webp", alt: "Natural-tone wood deck with built-in bench seating and wood railings among tall evergreens" },
  "Pressure-treated wood decking": { src: "/images/stock/pressure-treated-deck.webp", alt: "New pressure-treated pine deck with matching railings and stairs overlooking a backyard" },
};
