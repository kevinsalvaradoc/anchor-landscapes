// Local copy for the 10 town pages (300+ words each, unique per town).
// Only general, checkable local context: geography, lot types, housing stock,
// landmarks. No invented projects, counts or credentials (PRODUCT.md).
// Loaded into Payload by scripts/seed-content.ts; edited in /admin after that.

import type { Faq } from "./site";

export type TownCopy = { localContent: string; faqs: Faq[] };

const p = (...paras: string[]) => paras.join("\n\n");

export const townCopy: Record<string, TownCopy> = {
  "winnetka-il": {
    localContent: p(
      "Winnetka sits on the Lake Michigan shoreline between Kenilworth and Glencoe, and few North Shore villages have as many mature trees or as many lots shaped by ravines and bluffs. That combination makes outdoor projects here rewarding and also demanding. A new patio or outdoor kitchen has to work with grade changes, established root zones and houses that were often built long before anyone planned for outdoor living.",
      "In Winnetka, design usually starts with the trees. Large oaks, maples and elms define many yards, and their roots extend well past the canopy. We locate patios, walls and footings so they avoid the critical root zone, and we plan access routes so equipment does not compact the soil under trees you want to keep. Where a tree has to come out, we check the village's current rules on tree removal before the design is final.",
      "Drainage is the second priority. The North Shore's heavy clay soil holds water, and on sloped or ravine lots that water wants to move toward the house or under the new hardscape. We set grades, base depths and drainage paths before any paver goes down, so the patio stays level through Chicago's freeze and thaw cycles.",
      "Winnetka homes range from early twentieth century houses near the Elm Street, Hubbard Woods and Indian Hill districts to newer builds on larger lots. We choose stone, brick and wood to suit the architecture rather than forcing one look on every property. A limestone terrace may suit a Georgian house; a bluestone patio with clean steel edging may suit a modern one.",
      "Many Winnetka projects combine several pieces: a patio, a pergola, new planting and better screening from neighbors. We design these together as one plan, then build in the order that protects the work already done, so the finished yard looks like it was always meant to be there.",
    ),
    faqs: [
      { question: "Can you build a patio near a large old tree in Winnetka?", answer: "Often, yes. We map the tree's root zone first and adjust the patio's position, base depth or material to protect it. If the design would harm a tree you want to keep, we tell you and show an alternative." },
      { question: "Does my Winnetka project need a permit?", answer: "It depends on the work. Fences, decks, larger structures and some grading changes usually need village review. We confirm what your project needs before the build is scheduled." },
      { question: "Do you work on ravine and bluff lots?", answer: "Yes. Sloped lots usually need retaining walls, careful grading and drainage planning, which we design before any hardscape is placed." },
    ],
  },

  "glencoe-il": {
    localContent: p(
      "Glencoe is a lakefront village in Cook County, bordered by Winnetka to the south and Highland Park to the north, with the Chicago Botanic Garden at its western edge. Ravines cut through much of the village toward Lake Michigan, and many homes sit on wooded, uneven lots. Those conditions shape almost every outdoor project we design here.",
      "On a ravine or bluff lot, usable flat space is often the first thing a homeowner wants and the hardest thing to create. We use retaining walls, terraced planting beds and steps to turn a slope into level areas for dining, seating or lawn. Each wall is engineered for its height and the soil behind it, with proper base, drainage aggregate and drain pipe, so it does not lean or bulge after a few winters.",
      "Glencoe's architecture is varied. The village has homes by Frank Lloyd Wright in the Ravine Bluffs area, early twentieth century estates and many mid-century and newer houses. We look at the house before we pick materials: the colour of the brick, the line of the roof, the scale of the windows. A patio or pergola should look like it belongs to the house, not like it was added later.",
      "Planting matters as much as stone here. Many Glencoe yards back onto woodland or ravine edges, and a planting plan that ties the garden into that setting looks far better than a hard boundary. We keep healthy established planting where we can and choose new trees, shrubs and perennials that suit the light and soil each part of the yard actually has.",
      "Every Glencoe project is managed by one dedicated team. You meet us on the first site walk, review the design with us and see us on site through construction, so decisions made at the drawing stage are carried through to the finished build.",
    ),
    faqs: [
      { question: "How do you create flat space on a sloped Glencoe lot?", answer: "Usually with retaining walls and terracing. We design each wall for its height and the soil behind it, with drainage built in, then shape level areas for a patio, lawn or planting." },
      { question: "Can you match a new patio to an older home?", answer: "Yes. We choose stone, brick and edging to suit the house's materials and proportions, and bring samples to the design review so you can see them against the house." },
    ],
  },

  "lake-forest-il": {
    localContent: p(
      "Lake Forest is one of the larger North Shore communities, in Lake County, with lakefront bluffs, deep ravines and many properties on generous lots. The city's historic Market Square and its many estate homes give it a distinct character, and outdoor projects here are often larger in scope than in the more compact towns to the south.",
      "On a large property the main question is often order rather than size. We design the whole outdoor space as one master plan: arrival, terraces, outdoor kitchen, pool surround, lawn and planting. Then we agree which phases to build first. A phased plan lets the work be spread over more than one season while every stage still fits the finished design.",
      "Access and protection matter on established estates. Long driveways, mature specimen trees and existing gardens all need protecting while heavy materials come in. We plan routes for equipment and deliveries before work starts, use ground protection where needed and keep the build area contained, so the rest of the property stays usable during construction.",
      "Lake Forest homes are often traditional in style: Georgian, Tudor, French and colonial revival houses sit alongside newer builds. Natural stone, brick and well-proportioned structures suit these properties. We size pergolas, cabanas and outdoor kitchens to the house, choosing materials that will weather well and look settled within a few seasons.",
      "Ravines and bluffs need particular care. Water management on a sloping lot affects both the new work and the land below it, so we plan grading and drainage carefully and keep disturbance near slopes to a minimum. If a project needs city review or approval, we confirm the requirements early so they do not delay the schedule.",
      "From the first site walk to the final walkthrough, our team manages your project from design to completion, so the design is followed through on site.",
    ),
    faqs: [
      { question: "Can a large Lake Forest project be built in phases?", answer: "Yes. We design the full plan first, then agree phases with you. Each phase is built to fit the finished design, so nothing has to be torn out later." },
      { question: "How do you protect the rest of the property during construction?", answer: "We plan equipment and delivery routes before work starts, protect lawns, drives and root zones where needed and keep the work area contained." },
      { question: "Do you design outdoor kitchens and cabanas for larger properties?", answer: "Yes. Outdoor kitchens, cabanas, pergolas and terraces are designed together with the planting and lighting as one outdoor space." },
    ],
  },

  "highland-park-il": {
    localContent: p(
      "Highland Park stretches along Lake Michigan in Lake County, from the Ravinia district in the south to the lakefront neighborhoods in the north. The city is known for its ravines, which run from the west toward the lake, and for its range of homes, from early twentieth century houses to mid-century modern designs and new construction.",
      "Ravine and sloped lots are common here, and they make retaining walls one of the most requested projects in Highland Park. A well-built wall turns a slope into usable space: a level patio off the back of the house, a lawn the children can play on or a terraced garden that steps down to the trees. We size every wall for its height and the load behind it, with a compacted base, drainage aggregate and a drain line, so it stays straight through Chicago winters.",
      "Drainage comes before hardscape on every Highland Park project. Heavy clay soil and slopes push water toward foundations and across patios. We set grades so water moves away from the house, add drains where the yard needs them and build patio bases deep enough to resist frost heave.",
      "Many homeowners here want to use the yard for more of the year. Decks, covered porches and pergolas extend the season, and an outdoor kitchen or fire feature makes the patio a place to cook and gather rather than just a place to sit. We design these as one space, so the deck, the patio and the planting work together.",
      "Highland Park's mid-century modern homes reward a clean, restrained design: large-format pavers, simple steel or stone edges and structured planting. Older homes often suit brick, bluestone or natural stone. Whatever the style, we choose materials that suit the house and hold up to the climate.",
      "One team manages the whole project, so the plan you approve is the plan that gets built.",
    ),
    faqs: [
      { question: "Do I need a retaining wall on my Highland Park lot?", answer: "If you want level space on a slope, often yes. We assess the grade and soil on the first site walk and tell you whether a wall, terracing or regrading is the better option." },
      { question: "Can you add a deck and a patio as one project?", answer: "Yes. Many projects combine a deck off the house with a patio at grade. We design the levels, steps and materials together so they connect cleanly." },
    ],
  },

  "evanston-il": {
    localContent: p(
      "Evanston borders Chicago to the north and runs along the lake, with Northwestern University on its shoreline. It has some of the oldest housing on the North Shore, and many yards are smaller than in the towns further north. Lots are often narrow, served by alleys at the rear and close to neighbors on both sides.",
      "On a compact city lot every foot has to work. We design small yards with clear zones, such as a dining patio, a seating area and planting, and use level changes, built-in seating and vertical planting so the space feels larger than it is. A well-planned small yard can hold more than most people expect.",
      "Privacy is a common starting point in Evanston. Fences, screening walls and layered planting can give a yard a sense of enclosure without making it feel boxed in. We design fences and screens together with the planting, so the boundary looks deliberate from both the house and the yard.",
      "Access shapes how we build here. Narrow side yards and garages on the alley limit how equipment and materials reach the back of the property. We plan deliveries, staging and equipment size before work starts, protect neighboring property and keep the alley clear as far as the work allows.",
      "Many Evanston homes are in or near historic districts, with Victorian, Prairie style and early twentieth century houses that have real character. Brick, bluestone and natural stone usually suit these homes better than generic concrete products. If your property is in a historic district, some exterior work may need extra review, so we confirm what applies before the build is scheduled.",
      "From a single patio to a full backyard renovation, our team manages your project from design to completion, so the details you agree on at the first visit carry through to the finished space and you always know who to ask.",
    ),
    faqs: [
      { question: "Can you work on a small Evanston yard with only alley access?", answer: "Yes. We plan equipment size, deliveries and staging around the access you have, and protect neighboring property during the build." },
      { question: "What is the best way to add privacy to a city yard?", answer: "Usually a mix of fencing or screening and layered planting. We design them together so the yard feels private without feeling closed in." },
    ],
  },

  "wilmette-il": {
    localContent: p(
      "Wilmette sits between Evanston and Kenilworth on the lakefront, with Gillson Park and the Bahá'í House of Worship near the shore. The village has a wide mix of homes, from older houses on tree-lined streets east of Ridge Road to post-war and newer homes further west, and outdoor projects vary as much as the housing does.",
      "In the older parts of Wilmette, yards are often well established but tired: a cracked concrete patio, a walkway that has heaved, planting that has outgrown its space. Rebuilding the patio and walkways together, with matching materials and a proper base, is one of the most common projects we design here. It gives the yard a clean, consistent look and fixes the drainage and frost heave problems at the same time.",
      "Outdoor living is the other main request. Pergolas give a patio shade and structure, outdoor kitchens and fire features make it usable on cooler evenings, and lighting extends the hours you can enjoy the yard. We design the patio, the structure and the planting together, so the finished space feels like one outdoor room rather than separate pieces.",
      "Planting plans in Wilmette start with the light. Mature trees cast deep shade in many yards, while others get full sun all afternoon. We choose trees, shrubs and perennials for the conditions each part of the yard actually has, and plan for how they will look in every season, not just at installation.",
      "Wilmette's newer homes, especially on larger lots further west, often suit a complete backyard renovation: grading, drainage, a large patio, an outdoor kitchen, new lawn and planting, designed and built as one project. Building it all at once avoids tearing up finished work later and keeps every part of the yard consistent.",
      "Whatever the scope, Anchor manages the whole project, from the first site walk and design through to the finished build.",
    ),
    faqs: [
      { question: "Should I replace my patio and walkways at the same time?", answer: "Often it is worth it. Building them together means matching materials, consistent grades and one base preparation, which usually costs less than two separate projects." },
      { question: "Can you add a pergola to an existing patio?", answer: "Usually, yes. We check the patio's condition and base first. If it can carry the posts, we design the pergola to suit it; if not, we tell you what needs to change." },
    ],
  },

  "kenilworth-il": {
    localContent: p(
      "Kenilworth is the smallest village on the North Shore, set between Wilmette and Winnetka on the lake. It was planned in the late nineteenth century by Joseph Sears as a residential community, and many of its homes, including several by the architect George W. Maher, date from its early decades. Tree-lined streets and mature landscapes give the village a settled, consistent character.",
      "Outdoor projects in Kenilworth should respect that setting. We design around the house first: its period, its materials and how it sits on the lot. New patios, walls and structures should look as though they could have been there for decades. That usually means natural stone, clay brick and well-detailed wood or metal, chosen to suit the house's existing materials.",
      "Many Kenilworth properties have planting that has grown for generations. We assess what is healthy and worth keeping before we design anything new, and work new beds, paths and terraces around the best of the existing landscape. Protecting tree roots during construction is part of the plan, not an afterthought.",
      "Because the village is compact and quiet, how a project is run matters too. We plan deliveries, parking and working hours to keep disruption to neighbors low, keep the site tidy throughout and protect lawns, drives and walkways that are not part of the work.",
      "Typical Kenilworth projects include rebuilt terraces and garden walls, new walkways and entry steps, pergolas, outdoor living areas and complete garden renovations. Each one starts with a site walk where we look at the house, the trees, the drainage and how you want to use the yard. We then prepare a design you can review in detail before anything is built.",
      "From that first visit through design and construction, the same team stays with your project, so the details you agree at the start are the details that get built.",
    ),
    faqs: [
      { question: "Can a new patio suit an older Kenilworth home?", answer: "Yes. We select stone, brick and details to match the house's period and materials, and bring samples to the design review so you can judge them against the house." },
      { question: "How do you keep disruption low on a quiet street?", answer: "We plan deliveries and parking in advance, keep the work area contained and tidy, and protect the parts of the property that are not being worked on." },
    ],
  },

  "northbrook-il": {
    localContent: p(
      "Northbrook is an inland village in Cook County, west of the lakefront towns, with mostly suburban lots that are larger and flatter than the ravine properties closer to the lake. Branches of the Chicago River run through the area, and many homes date from the post-war decades onward, which shapes both the opportunities and the problems we see in Northbrook yards.",
      "A flat yard is easier to build on, but it is not automatically well drained. Heavy clay soil and low spots can leave water standing against foundations or across lawns after a storm. On Northbrook projects we check grades early and plan drainage first, so water moves away from the house and the new patio or deck stays dry and level.",
      "Many Northbrook homeowners want more living space outside. A common project combines a paver patio at grade with a composite deck off the back door, connected by steps and finished with planting and lighting. A pergola or outdoor kitchen often follows. We design these together, so the levels, materials and traffic flow work as one space rather than as separate additions.",
      "Privacy is another frequent request, especially where yards back onto neighbors or busier roads. We design fences, screens and planting together so the boundary is attractive from both sides and suits the house.",
      "Deck footings in the Chicago area have to go below the frost line, and patio bases must be deep and well compacted to resist frost heave. We build to those standards on every project, because shortcuts in the base show up as sinking and shifting a few winters later. Before any digging, utility lines are marked through JULIE, the Illinois one-call service.",
      "One team manages the whole project, from the first site walk to the final walkthrough, so the design, scope and schedule you approve are carried through on site and you always know who to call with a question.",
    ),
    faqs: [
      { question: "My Northbrook yard is flat. Do I still need drainage work?", answer: "Often, yes. Flat yards on clay soil can hold water against the house or under a patio. We check grades and plan drainage before the patio or deck is built." },
      { question: "Should I choose a deck or a patio?", answer: "It depends on the height of your back door and how you use the yard. Many homes benefit from both: a deck at door height and a patio at grade, connected by steps." },
    ],
  },

  "glenview-il": {
    localContent: p(
      "Glenview is a large village in Cook County, inland from the lake, with a mix of older neighborhoods, post-war homes and newer development, including The Glen on the site of the former Naval Air Station Glenview. Lot sizes and house styles vary widely across the village, and outdoor projects range from a single patio to a complete backyard renovation.",
      "Outdoor kitchens and entertaining areas are among the most requested projects in Glenview. A good outdoor kitchen is planned around how you cook and host: where the grill sits relative to the house, where guests gather and how smoke and sun move through the space. We design the kitchen, the patio around it and the seating together, then add pergolas, fire features and lighting so the space works from spring through autumn.",
      "Fencing and screening are usually designed alongside the patio rather than after it. A fence, a screening wall or a row of evergreens can make a yard feel private, but it works best when its height, material and position are chosen with the rest of the design. We plan the boundary and the planting together so the yard feels enclosed without feeling closed in.",
      "Newer Glenview homes often come with a basic builder's yard: a small patio, sod and a few shrubs. These properties are ideal for a complete backyard renovation, with grading and drainage corrected first, then a larger patio, an outdoor kitchen, planting and lighting designed as one plan.",
      "Older homes in Glenview often need the basics rebuilt: a heaved walkway, a sinking patio, steps that no longer meet the door. We rebuild these on a proper compacted base designed for Chicago's freeze and thaw cycles.",
      "Every Glenview project is managed by one dedicated team, from the first visit to the finished build, so the design you approve is the design carried through on site.",
    ),
    faqs: [
      { question: "What should I plan for in an outdoor kitchen?", answer: "How you cook and host, where the kitchen sits relative to the house, utilities such as gas and power, and how sun and smoke move. We work these out on the first site walk." },
      { question: "Can you renovate a newer builder-grade yard?", answer: "Yes. We usually correct grading and drainage first, then design the patio, kitchen, planting and lighting as one complete plan." },
    ],
  },

  "skokie-il": {
    localContent: p(
      "Skokie borders Chicago and Evanston and is one of the larger villages in Cook County, with a long history as an established residential community. Much of its housing is mid-century: brick ranches, Cape Cods and split-levels on compact suburban lots. Those yards are often well proportioned but need updating, and small changes can make a big difference to how a Skokie backyard is used.",
      "Concrete is a common starting point here. Many Skokie homes still have original concrete patios, walkways and steps that have cracked, settled or heaved over the decades. We replace these on a properly compacted base, either with new concrete finished to suit the house or with pavers or natural stone where a better look is wanted.",
      "On a compact lot, a good plan makes every part of the yard usable. We design clear zones for dining, seating and play, keep paths simple and use planting to soften fences and screen neighbors. A well-designed small yard often feels larger after the work than before it.",
      "Privacy fencing is another frequent request in Skokie, where neighbors are often close on every side. We design fences that suit the house and the street, set posts deep enough for Chicago winters and combine fencing with planting so the boundary is attractive from both sides.",
      "Lawn and planting finish the job. Sod gives an instant lawn where the old one has failed; artificial turf can suit shady or heavily used areas where grass struggles. Planting is chosen for the light and soil each part of the yard actually has, with shrubs and perennials that stay attractive through the seasons and do not outgrow the space.",
      "Utility lines are located before any digging, and the site is kept tidy and protected throughout. From the first site walk to the final walkthrough, our team manages your project from design to completion.",
    ),
    faqs: [
      { question: "Should I replace my old concrete patio with concrete or pavers?", answer: "Both can work. Concrete costs less up front; pavers and natural stone offer more colour and pattern and are easier to repair. We show you both options at the design stage." },
      { question: "Is artificial turf a good option for a small yard?", answer: "It can be, especially in heavy shade or high-traffic areas where grass struggles. We compare it with sod for your yard and explain the trade-offs." },
    ],
  },
};
