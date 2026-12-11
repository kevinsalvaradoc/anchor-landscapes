# Final page-by-page revisions: plan (10 Dec 2026)

**Sources, in order of authority (client instructions win over our earlier rules):**
1. Kevin's chat copy: `docs/brief/2026-12-10/kevin-chat-copy.md` (verbatim).
2. `docs/brief/2026-12-10/final-page-by-page-revisions.docx` / `.txt`. Use the *Updated* version; v1 is superseded.
3. The homepage reference of 7 Dec (still the primary visual reference).

**Scope:** this is a refinement, not a rebuild. Keep every route, deliverable and function. The one route change is the deck page.

## Assets (in `docs/brief/2026-12-10/`)

| File | Use |
|---|---|
| `logos/logo-horizontal.png` | Header. Replaces the provisional wordmark. Needs a transparent, trimmed web export (SVG/PNG/WebP), plus a light-on-forest version for the footer. |
| `logos/logo-stacked*.png` | Footer, Open Graph image and favicon source. The "Design • Build • Maintain" tagline version is **not used** until Kevin confirms "Maintain" (maintenance is not an advertised service). |
| `photos/pergola-pool-terrace-fireplace.png` | Homepage hero (full-width, golden hour) |
| `photos/pergola-dining-terrace.png` | Landscape Design & Build card and Pergolas & Cabanas |
| `photos/outdoor-kitchen-fireplace.png` | Outdoor Kitchens & Living |
| `photos/stone-terrace-fire-pit.png` | Hardscaping and Paver Patio |
| `photos/covered-porch-deck.png` | Decks & Porches and Deck Installation |
| `photos/cedar-privacy-fence.png` | Fencing & Privacy and Fence Installation |
| `photos/front-entry-walkway-garden.png` | Walkway Installation and Planting |
| `chat-images/*.png` | Layout references only (About sections, deck materials, services grid) |

**Photo rule:** the 7 photos look AI-generated, so they are marketing illustrations only. Mark them `placeholder: true`. Never show them as Anchor work or label them with a town, and write accurate alt text. Kevin must confirm we can use them. Each one goes up once in /admin media as WebP at a reasonable size; the PNG originals are about 3 MB each.

## Rules that change (update CLAUDE.md)

- **Positioning:** "One Vision. One Team. From Design to Completion." Anchor is the single design-build company for the homeowner's whole agreed project. Marketing copy no longer mentions coordinating trades or subcontracting. Still never claim exclusively in-house crews.
- **Owner:** "Kevin A., Founder & General Manager" may now be named. Never say Veteran-Owned.
- **CTA:** "Request a Consultation" everywhere. Supporting line: "Tell us about your vision. We'll review your inquiry and contact you to discuss the next steps." No automatic site-visit promise.

## Phases

### R1: Global (once, across the site)
- Real logo in the header, footer, favicon and Open Graph image; remove `wordmark.tsx` from use.
- Copy sweep in `lib/content/site.ts`, `service-pages.ts`, `components/home/gated-sections.tsx`, `app/(site)/about/page.tsx` and `scripts/brief-wording.ts`:
  - "coordinated specialty trades", "coordinate qualified trades" and "one crew" become "our team manages your project from design to completion";
  - keep technical disclosures where needed.
- Process (everywhere): Discover, Design, Plan, Build, Enjoy, using the shared step copy from the doc (p.7). The Build step reads "Our team brings your approved design to life, managing construction, quality and communication."
- Section titles: replace "How a ___ project runs" with "Our Design & Construction Process".
- Scope line: "Your proposal is tailored to the agreed scope, site conditions and materials." This replaces "Every project is priced from its design".
- Header nav: Services, Our Work (hidden until real projects exist), Our Process, About, Communities, then the Request a Consultation button.
- Footer: verify the phone, email and privacy link; Snow & Ice links out (commercial); no empty links.
- Use American English and plain language.

### R2: Homepage
- Hero: keep "Exceptional Outdoor Living. Thoughtfully Designed.", the subheading and the North Shore line. The doc asks for a **full-width golden-hour image with a readable overlay**, which replaces the split hero.
- Trust strip: Integrated Design & Build • Dedicated Project Management • Quality Craftsmanship • Personalized Service. Four restrained icons, two by two on mobile.
- Featured services: keep the 3 (design-build first) with distinct images: complete yard, kitchen, stone terrace.
- Selected work: stays hidden, as does Our Work in the nav.
- About Anchor: "Beautiful Spaces. Built with Purpose." with "We bring thoughtful design, quality craftsmanship and dedicated project management together under one team." Use a licensed garden detail until a founder photo arrives.
- Then the process (5 steps), testimonials (genuine only, hidden otherwise) and Communities (10 towns, linked).
- Final CTA: "Let's create something beautiful." with Request a Consultation, a forest panel and the phone as the secondary action.

### R3: Services directory and 7 categories
- `/services`: H1 "Thoughtfully Designed. Beautifully Built." plus the doc's intro.
  - Seven photo-led cards with design-build first or largest (`services-directory-grid.png`).
  - Show the existing child pages; no extra nav levels.
- Category hero subheadings, scope notes and image directions per doc p.3. Highlights:
  - Design & Build: change the construction line.
  - Decks: composite, cedar and pressure-treated.
  - Landscape Installation: drop "living layer".
  - Fencing: no safety guarantees.

### R4: Individual services (13 pages)
- Keep the H1s and routes. Each page gets the doc's new hero line, a service-specific hero image (no reused category image) and the heading "Designed Around Your Lifestyle" (or a service-specific version) in place of the generic benefits heading.
- Remove the qualified claims the doc lists:
  - one-day sod;
  - drainage, basement or puddle guarantees;
  - no-cracking promises;
  - absolute erosion and safety claims;
  - "safe for everyone".
- Fix the shared terrace image and alt text on the hardscaping child pages.
- **Deck Installation:**
  - Rename and move to `/decks-porches/deck-installation`, with a 301 from `/decks-porches/composite-deck-installation`.
  - Update the H1, SEO title, nav, internal links, sitemap and the related links on town pages.
  - Hero: Kevin's headline and description (chat).
  - Material section: Composite, Cedar and Pressure-Treated with a photo and label each. Compare appearance, upkeep, cost and warranties; warranties are product-specific, so give no durations.
  - Keep "composite" keywords. Clarify the framing inspection.
  - Needs a data migration for the CMS service doc (slug, title, copy) and a redirect in `next.config.ts`.

### R5: Service areas (10 towns)
- Directory: keep the heading, or use "Proudly Serving Chicago's North Shore"; clean grid of 10 links.
- Each town:
  - SEO title "Landscape Design & Build in [Town], IL | Anchor Landscapes";
  - H1 "Landscape Design & Construction in [Town], IL";
  - intro "Thoughtful outdoor design and construction for [Town] homeowners, with one team managing your project from concept to completion."
- Keep the unique local copy, service links and FAQs, with distinct meta descriptions.
- Never label stock as a home in a given town.

### R6: About, Process, Our Work
- About follows the 8-section structure in `kevin-chat-copy.md`:
  - hero "Thoughtfully Designed. Built with Purpose." plus the doc's intro;
  - Our Story (Kevin's text);
  - Meet Kevin A. (long bio, short version as the card);
  - Built Through Experience timeline;
  - More Than Landscape Expertise (Anchor / KSA Construction / Alderline Exteriors cards, using the KSA images Kevin sent when we have usable files);
  - The Standards Behind Our Work (the 4 standards from the chat image; these replace the doc's value list);
  - One Vision. One Team.;
  - CTA "Let's Create Something Exceptional."
- Remove the negative maintenance-crew comparison; the snow link goes to the footer only.
- Process page: the doc's step copy and visuals, plus the FAQ "Do you design and build?" with the doc's answer.
- Our Work: stays hidden. Check that the CMS supports title, town, service, vision, approach, scope, result, gallery, matched before/after, optional investment and duration, and a verified review, with blank fields hidden.

### R7: Consultation, privacy, 404
- `/request-consultation`: headline "Tell Us About Your Vision." plus the doc's intro.
- Step 1: merge "Complete outdoor transformation" and "Landscape Design & Build" into **Complete Landscape Design & Build** (`lib/leads/fields.ts`, stored options keep the old value for existing leads). Multi-select, description, optional photos (up to 8).
- Step 2: the same 7 budget bands, with "Not sure" optionally reading "I'd like guidance". Timeline options stay.
- Step 3: same fields; surrounding communities allowed. The confirmation explains the next steps: review, discovery call, site visit when appropriate.
- Privacy policy: no decorative image; real vendors, retention and contact; owner review.
- 404: branded, with Home and Consultation links.

### R8: QA and acceptance (doc p.8)
- Logo, mobile/tablet/desktop, contrast, links, proofreading.
- Real form end to end including photo upload (needs the private Blob store), spam protection, notifications.
- Titles, descriptions, schema, sitemap, the deck redirect, staging noindex, GA4 on successful submissions only.
- PageSpeed and broken links.
- Handover: owner-controlled accounts, admin, recorded tutorial, backup instructions.

## Questions for Kevin
1. The 7 photos look AI-generated. OK to use them as illustrative images (never as "our work")?
2. Which logo goes in the header (we suggest the horizontal one)? Can we get the source or a transparent file? Should "Design • Build • Maintain" be used, given maintenance isn't listed as a service?
3. A founder photo for "Meet Kevin A."?
4. The KSA Construction images: final files for the "More Than Landscape Expertise" cards?
5. Deck warranties: we'll describe them as product-specific (no years) unless he gives exact terms.

## Still open from before
Real photos of work and reviews, Google access, DNS, admin email, private Blob store, Resend key, commit/push.

## Status (10 Dec, end of day): R1 to R7 built and tested locally; not deployed

**Assumptions in use until Kevin answers:**
- His 7 photos are illustrations (`placeholder: true`).
- The horizontal logo is in the header; the "Maintain" tagline version is not used.
- No founder photo.
- Deck warranties are described as product-specific.

**Done**
- **Real logo:** header, footer (light version), mobile menu, favicon, apple icon, schema and admin.
- **Copy:** "one team" wording across the site. "Request a Consultation" with the new supporting line and no site-visit promise. New process copy.
- **Templates:**
  - "Our Design & Construction Process" heading.
  - The proposal-scope line in place of "priced from its design".
  - "Designed Around Your Lifestyle" heading.
- **Homepage:**
  - Full-bleed golden-hour hero with a forest scrim, as in the doc's concept.
  - Trust strip with four icons.
  - About Anchor section in Kevin's wording.
  - Nav label "Communities".
- **Services directory:** Kevin's headline and intro, his card order with design-build first and largest, real links to the child pages.
- **Service pages:**
  - Category summaries and service hero lines as in the doc.
  - The claims the doc lists are removed or qualified.
  - A service-specific hero photo per page: Kevin's photos plus 9 licensed stock images, sources in `public/images/placeholder/SOURCES.md`.
- **Deck Installation:**
  - New URL `/decks-porches/deck-installation`, with a 308 from the old URL.
  - Three materials with photos; warranty and resurfacing answers.
- **Towns:** title, H1 and intro templates; distinct meta descriptions taken from each town's local copy.
- **About page:** Kevin's 8 sections, in the new `about-page` global (editable in /admin; migration `20261210_173433_about_page`).
- **Process page:** the doc's step copy.
- **Consultation form:**
  - "Tell Us About Your Vision." headline.
  - The merged "Complete Landscape Design & Build" option.
  - "Not sure, I'd like guidance" budget option.
  - Next steps: review, discovery call, site visit when appropriate. Same wording on the thank-you page and in the confirmation email.

**Data:** `scripts/revision-2026-12-10/upgrade.ts` (dry run by default, `-- --apply` to write).
- It replaces a field only while the field still holds the old default.
- It renames the deck page and fills the About global.
- It was tested on the local database; a second run changes nothing.
- The town local copy stays above the 300-word minimum.

**QA (local production build):** 37 pages at 320 to 1440 px. No overflow, one H1 per page, no console errors, no axe violations, no broken links, no undersized targets; lint and types are clean.

**To go live (needs approval):**
1. Deploy. `vercel-build` runs the About migration.
2. Run `upgrade.ts` against production: dry run first, then `--apply`.
3. Check `/decks-porches/composite-deck-installation` redirects.

**Open for Kevin:** photo rights, logo choice and source file, founder photo, KSA and Alderline images for the About cards, a pergola photo (the current one is weak), cedar species confirmation, deck warranty terms.
