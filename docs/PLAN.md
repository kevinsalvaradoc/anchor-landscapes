# Anchor Landscapes Redesign: Build Plan

Fiverr order: $1,000, 30-day delivery, started 26 Nov 2026.
Contract: `~/Downloads/Anchor_Landscapes_Website_Deliverables.docx`. If this plan and that document disagree, the document wins.
Reference: https://skylinexteriors.com (screenshots in `docs/reference/skyline/`).
Current site: anchorlandscapes.com, WordPress + Elementor, ~20 s load (screenshots in `docs/reference/anchor-current/`).

---

## 1. What we are building

A premium **landscape design and build** company site. It is not a maintenance or lawn care site. The main message: one point of contact from design through construction for complete outdoor transformations.

**Page count: 37 core pages plus one page per project**

| Group | Count | Pages |
|---|---|---|
| Main | 14 | Home, About Us, Services (hub), Landscape Design & Build, Landscape Installation, Hardscaping, Fencing & Privacy, Decks & Porches, Pergolas & Cabanas, Outdoor Kitchens & Living, Our Projects, Our Process, Service Areas (hub), Request a Consultation |
| SEO service pages | 12 | See the category map below |
| Town pages | 10 | North Shore list (client to confirm) |
| Legal | 1 | Privacy Policy |
| Projects | n | One page per project, CMS-driven |

The thank-you page, 404 and the CMS studio are extras and aren't counted.

**Not included:** Reviews page (testimonials appear across the site instead), Snow & Ice page (nav and footer link to https://alvaradosnowremoval.com, opening in a new tab), maintenance, lawn care, blog, financing, careers.

### Service category map (navigation and URLs)

| Main category `/[category]` | SEO sub-pages `/[category]/[service]` |
|---|---|
| Landscape Design & Build `/landscape-design-build` | Complete Backyard Renovations |
| Landscape Installation `/landscape-installation` | Sod Installation, Artificial Turf Installation, Grading & Leveling, Planting & Garden Installation |
| Hardscaping `/hardscaping` | Paver Patio Installation, Paver Driveway Installation, Retaining Wall Installation, Walkway Installation, Concrete Installation & Replacement |
| Fencing & Privacy `/fencing-privacy` | Fence Installation |
| Decks & Porches `/decks-porches` | Composite Deck Installation |
| Pergolas & Cabanas `/pergolas-cabanas` | (none) |
| Outdoor Kitchens & Living `/outdoor-kitchens-living` | (none) |

That's 7 categories and 12 sub-pages. The desktop nav shows **Services** as a mega-menu with the 7 categories in columns and their sub-pages listed underneath. On mobile it's an accordion. The primary nav stays at six items: Services, Projects, Process, About, Service Areas, plus a "Request a Consultation" button and a phone number.

**SEO risk to resolve with the keyword research:** "Fencing & Privacy" vs "Fence Installation" and "Decks & Porches" vs "Composite Deck Installation" compete for the same search terms. To keep them apart:
- The category page targets the broad term (for example "fence company North Shore IL") and covers privacy screening, gates and living screens.
- The sub-page targets the specific term (for example "fence installation [materials]") and covers materials, process and cost factors.
- Each page links to the other with clear anchor text.

### Other URLs

```
/                               Home
/about                          About Us
/services                       Services hub
/projects                       Our Projects (filter by category)
/projects/[slug]                Project case study
/process                        Our Process
/service-areas                  Service Areas hub (map + 10 towns)
/service-areas/[town]           e.g. /service-areas/winnetka-il
/request-consultation           Lead form
/request-consultation/thank-you noindex, conversion page
/privacy-policy
/admin                          Payload CMS admin (noindex, login)
```

### Redirects (301) from the current WordPress site

| Old | New |
|---|---|
| `/build/` | `/landscape-design-build` |
| `/maintain/` | `/services` (maintenance is not offered on the new site) |
| `/snow-ice-management/` | `https://alvaradosnowremoval.com` |
| `/contact-us/` | `/request-consultation` |
| `/about-us/` | `/about` |
| `/privacy-policy/` | `/privacy-policy` |
| `/seperate-section/`, `/test/` | `/` (junk pages; check whether they're indexed) |
| `/elementskit_content/*`, `/wpr_templates/*`, `/wp-*` | `/` |

Before launch, pull the full indexed URL list from Search Console and Google `site:` results and add anything missing.

---

## 2. Tech stack

Same setup as Alderline, including Payload CMS (switched from Sanity on 28 Nov 2026; Kevin to confirm in chat, since the deliverables document says Sanity).

- **Next.js 16** (App Router, TypeScript), **React 19**, **Tailwind v4**, **shadcn** (latest CLI, base-ui primitives). Use **bun** for everything.
- **Payload CMS 3** at `/admin`, inside the same Next.js app. Content and leads live in Anchor's own Postgres database (Neon on Vercel); photos in Vercel Blob. No separate CMS subscription.
- **Rendering:** every page is prerendered, so all the text is in the HTML source. Content is read through `lib/cms.ts` (cached, tag `cms`); saving in /admin revalidates the tag, so edits go live in seconds without a rebuild.
- **Motion:** GSAP + Lenis through one motion root using data attributes, the same pattern as Alderline. The hero uses CSS only. Everything stays visible with reduced motion or with JS turned off.
- **Images:** uploaded in /admin (Payload media, Vercel Blob), served through `next/image`. Hero images load with `priority`.
- **Forms:**
  - A Server Action with zod validation.
  - **Cloudflare Turnstile** plus a honeypot field and a time-to-submit check.
  - Photo uploads go straight to Vercel Blob (client upload, at most 8 files and 10 MB each, images only).
  - Every lead is saved first (the Payload `leads` collection), then emailed through **Resend** to support@anchorlandscapes.com, and the customer gets a confirmation email.
- **Tracking:** GA4 through `@next/third-parties`, plus Google Ads conversion events (`generate_lead` on the thank-you page and a `phone_click` event on every `tel:` link). All IDs come from environment variables, and the site works with them empty.
- **Hosting:** Vercel, on the client's account (agreed in chat).
- **Repo:** `~/Documents/Freelancing/anchor-landscapes`. Transfer the git repo to Anchor at handover.

---

## 3. CMS content model (Payload)

The client must be able to add, edit and remove services, towns, projects, photos and site copy on their own.

| Type | Key fields |
|---|---|
| `siteSettings` (singleton) | name, phone, email, address, hours, logo, social links, Snow & Ice URL, footer text, default SEO, GA/Ads IDs (read-only for editors) |
| `homePage` (singleton) | hero (headline, sub, media, CTAs), featured projects, featured services, process teaser, testimonial picks, CTA band |
| `aboutPage`, `processPage`, `servicesPage`, `serviceAreasPage`, `projectsPage`, `consultationPage`, `privacyPage` (singletons) | page-specific blocks + `seo` |
| `serviceCategory` | title, slug, order, hero, intro, "what's included" list, rich body, process override, FAQs, related projects, testimonials, `seo` |
| `service` (sub-page) | title, slug, **category ref**, hero, body, included items, materials, cost factors, FAQs, related projects, `seo` |
| `town` | name, slug, county, neighbourhoods, unique intro + body (required, minimum length), local notes (soil, permits, HOA, lot types), featured projects in that town, FAQs, geo coords, `seo` |
| `project` | title, slug, town ref, services refs, completion month/year, duration, scope, materials, challenges, story, **before/after pairs**, gallery, testimonial ref, featured flag, `seo` |
| `testimonial` | quote, name, town, project ref, source (Google, etc.), verified flag |
| `faq` | question, answer (reusable across pages) |
| `lead` (private dataset) | every form field, uploaded photo URLs, UTM/gclid, page source, status (new, contacted, quoted, won, lost) |
| `seo` (object) | title, description, OG image, noindex, canonical override |

Studio setup:
- Desk structure grouped as Pages / Services / Towns / Projects / Testimonials / Leads.
- Live preview through the Presentation tool.
- Validation rules: title length, required alt text, at least 300 words for town bodies.

**Data-gated sections, the same rule as Alderline:** testimonials, project counts, stats and before/after only render when real data exists. No invented reviews, numbers or "40+ projects" style stats. Stock photos are flagged `placeholder` and never shown as a project.

---

## 4. Consultation form (lead qualification)

The fields the client asked for:

1. Name, email, phone (required)
2. **Project address** (street, town, ZIP). The town is a select from the 10 towns plus "Other".
3. **Services**: multi-select chips covering all 7 categories and 12 sub-services
4. **Estimated budget**: ranges (client to confirm the brackets, e.g. under $15k / $15–30k / $30–60k / $60–100k / $100k+)
5. **Desired timeline**: ASAP / 1–3 months / 3–6 months / next season / just planning
6. **Project description**: textarea
7. **Optional photos**: property or inspiration images, drag and drop or camera on mobile
8. How did you hear about us (optional)
9. Hidden: UTM, gclid, landing page, referrer

UX:
- On mobile the form is broken into 2–3 steps with a progress bar. On desktop it's a single form.
- Inline validation; the form state survives a failed submit.
- Large touch targets, and `inputmode`/`autocomplete` on every field.

Delivery order: save the lead, then email the team (with a summary table and photo links), then send the customer confirmation, then redirect to `/thank-you`, which fires the conversion. If the email fails, the lead is still saved and the failure is logged (lessons from the lost-leads issue on 20 Nov).

---

## 5. Design direction

> **Redesigned 28 Nov 2026: dark premium, minimal** (navy canvas, off-white type, leaf-green actions, Satoshi, full-bleed photography, GSAP + Lenis motion). This replaces "Plan to Place" below.
>
> **Earlier, 27 Nov 2026: "Plan to Place."** The page moves from a landscape architect's drawn plan to the finished, built yard, which is Anchor's "one team, design to build" promise. Drafting-film off-white and navy ink from the logo, leaf green only for the action, title blocks and sheet numbers as working chrome, full-bleed photos of the results, square corners. The full contract is in `.impeccable/surfaces/app-page-tsx.md` and replaces the dark-canvas palette below. The notes below are kept as research only.

Goal: premium, sophisticated, modern, timeless. This is **inspired by** Skyline, not a copy of it. Anchor gets its own identity.

**What works on Skyline and we keep the idea of:**
- A dark, warm canvas
- Large photography doing the visual work
- A serif display face with an italic accent word
- Small uppercase eyebrows
- Hairline-bordered cards
- A numbered process strip
- Service pages structured as hero → included → process → FAQs → CTA
- Town pages with local content and neighbourhood chips

**What we do better:**
- All text is server-rendered.
- No fake stats or reviews.
- No "Claim my spot" pressure copy.
- Before/after sliders on real projects.
- Faster LCP.
- A real case-study layout (Skyline's case studies are thin).
- Clearer mobile CTAs: a sticky bottom bar with Call and Consultation.

**What we take from the GSAP style reference:**
- Warm off-black canvas (≈`#0e100f`) and cream text (≈`#fffce1`) instead of pure black and white
- Hairline dividers
- Large display type with tight tracking (but sized for a landscape brand, not 224px)
- Thin outlined pill buttons for secondary actions
- No drop shadows; depth comes from surface steps

**What we don't take from it:**
- The multi-colour category taxonomy
- 3D blobs
- Curly-brace eyebrows (that's GSAP's signature)

**Starting palette, to refine against Anchor's logo:**
- Canvas `#0e100f`, raised surface `#171a17`, hairline `#2c302b`
- Cream text `#f6f1e1`, muted text `#8a8a7c`
- **One** brand accent taken from the logo (likely a deep green or brass). It's used only for the primary CTA and key highlights.
- Light "stone" sections (`#efe9dc`) occasionally break up the long dark scroll, so the photos read as gardens and not nightclubs.

**Type:**
- A refined display serif with a true italic, chosen via `/ui-ux-pro-max` and `/design-taste-frontend` and kept different from Skyline's Cormorant.
- Paired with a humanist sans for body text (not Inter or Roboto).
- Body text 16–19px, display text 56–128px with `clamp()`.

**Motion (per `/emil-design-eng`):**
- Subtle reveals and image clip-reveals on scroll.
- Before/after drag handle that follows the finger 1:1.
- Mega-menu opens in under 200ms with origin-aware scale.
- No scroll-jacking. Respect `prefers-reduced-motion`.

**Skills to load for every UI step:** `/ui-ux-pro-max` (design-system + `--stack nextjs` / `shadcn`), `/impeccable` (writes PRODUCT.md and DESIGN.md at the repo root, which become the design authority), `/design-taste-frontend` (anti-slop pre-flight) and `/emil-design-eng` (interaction polish). Put this rule in the repo's CLAUDE.md, the same way as Alderline.

---

## 6. Page templates

| Template | Used by | Sections |
|---|---|---|
| **Home** | / | Full-bleed hero (best transformation photo or short video, serif headline, 2 CTAs), service-area strip, "One team, design to build" intro, 7 service categories (image cards), featured transformation with before/after, projects carousel, process in 5 steps, testimonials, towns, FAQ, final CTA |
| **Category** | 7 pages | Hero with breadcrumb, intro + "what's included" grid, sub-service cards (if any), materials, related projects, process (short), testimonial, FAQ (with FAQ schema), towns we serve this in, CTA |
| **Service** | 12 pages | Same skeleton, more specific: scope, materials/options, cost factors, timeline, Chicago freeze-thaw notes, related services, FAQ, CTA |
| **Town** | 10 pages | Town hero, unique local intro, services offered in [town] (links), projects in or near the town, neighbourhoods, local considerations (permits, lot types, soil), testimonial from the town if any, FAQ, CTA |
| **Project index** | /projects | Filter by category, editorial grid (mixed aspect ratios) |
| **Project case study** | /projects/[slug] | Hero image, facts bar (location, duration, services, materials), story (challenge → approach → result), before/after slider(s), gallery with lightbox, testimonial, related projects, CTA |
| **About** | /about | Story, positioning, leadership (Kevin + Jeffry bios, client wording), values, testimonials, CTA |
| **Process** | /process | 5–6 steps in detail (consult → design → proposal → build → walkthrough), what the client receives at each step, FAQ |
| **Service Areas** | /service-areas | Map (static SVG or lightweight Mapbox), list of 10 towns with short blurbs |
| **Consultation** | /request-consultation | The form plus a side panel: what happens next, phone, hours, a testimonial |

**Global:**
- Header: transparent over the hero, solid on scroll, with the mega-menu.
- Footer: services, towns, company links, Snow & Ice link, contact, socials, privacy.
- Mobile sticky Call / Consultation bar.
- Breadcrumbs on every inner page.

---

## 7. SEO

- **Keyword research:** in phase 1, build `docs/seo-keyword-map.md` mapping one primary keyword and 2–4 secondary keywords to every URL. Use Semrush if the connector gets authorised, otherwise Google Keyword Planner and SERP checks. No two pages target the same primary term.
- **Metadata:** each page's title and description come from each document's `seo` fields, with templated fallbacks (`{Service} in {Town}, IL | Anchor Landscapes`). Title ≤ 60 characters, description ≤ 155.
- **Structured data:**
  - `LandscapingBusiness` / `HomeAndConstructionBusiness` sitewide (NAP, areaServed = 10 towns, sameAs)
  - `Service` on category and service pages
  - `FAQPage` where FAQs appear
  - `BreadcrumbList` everywhere
  - `CreativeWork`/`ImageGallery` on projects
  - **No** `AggregateRating` unless real, verified reviews exist
- **Technical:**
  - `app/sitemap.ts`, built from the CMS
  - `app/robots.ts`
  - Self-referencing canonicals
  - `redirects` in `next.config.ts`
  - OG images per page
  - Exactly one H1 per page
  - Required alt text on every uploaded photo
- **Internal linking:**
  - category ↔ sub-service
  - service → towns that offer it
  - town → services and projects in that town
  - project → its services and town
- **Unique content:** every town and service page needs unique copy (town pages must not be the same text with the name swapped). The client may supply key wording (home headline, bios, CTAs).

---

## 8. Phases (4 weeks after content arrives)

Each phase ends with a checkpoint where we stop and review together.

### Phase 0: Setup (day 1–2)
- [ ] Scaffold Next.js 16 + Tailwind v4 + shadcn (base-ui) with bun. Add ESLint and Prettier.
- [ ] Repo CLAUDE.md / AGENTS.md with the skill rules and project rules (copy and adapt from Alderline).
- [ ] Run `/impeccable` setup to write PRODUCT.md and DESIGN.md.
- [x] Payload CMS at `/admin` with the §3 collections, seeded from the defaults (done 28 Nov).
- [ ] Vercel project with preview deploys, plus env vars (DATABASE_URI from Neon, PAYLOAD_SECRET, Resend, Turnstile, Blob).
- [ ] Pull Anchor's logo, colours, phone and address from the current site.

### Phase 1: Design system and homepage (days 3–7) **(client approval gate)**
- [ ] Keyword research and the URL-to-keyword map.
- [ ] Design tokens (colour, type scale, spacing, radius, motion) in `globals.css` `@theme`.
- [ ] Core components: header with mega-menu, footer, buttons, section/eyebrow, image card, before/after slider, testimonial, FAQ accordion, CTA band, mobile sticky bar, breadcrumb.
- [ ] Homepage, fully designed and responsive, with real photos where available and marked placeholders otherwise.
- [ ] Deploy a preview and send it to Kevin. **Do not build the other pages until the homepage is approved.** The contract includes 2 revision rounds.

### Phase 2: Templates (week 2)
- [ ] Category, service and town templates driven by the CMS.
- [ ] Projects index and case-study template.
- [ ] About, Process, Services hub, Service Areas hub, Privacy.

### Phase 3: Forms and leads (week 2–3)
- [ ] Consultation form (§4) with multi-step mobile, uploads, Turnstile, lead storage, Resend emails and thank-you page.
- [ ] Leads view in the Studio, plus a CSV export.
- [ ] End-to-end test: submit from mobile and desktop and confirm the inbox, the confirmation email and the saved lead.

### Phase 4: Content (week 3)
- [ ] Write and load the copy for 7 categories, 12 services and 10 towns, plus the client-supplied wording.
- [ ] Load the projects, before/after pairs and testimonials.
- [ ] Alt text, metadata and FAQs on every page.

### Phase 5: SEO, tracking and QA (week 4)
- [ ] Schema, sitemap, robots, canonicals, redirects, OG images.
- [ ] GA4, Search Console verification, Ads conversion events (form and phone).
- [ ] Lighthouse mobile and desktop (target 90+ in every category), Core Web Vitals, axe accessibility pass, broken-link crawl, no-JS check (all text visible).
- [ ] Cross-browser: Safari iOS, Chrome Android, desktop Chrome, Safari and Firefox.

### Phase 6: Launch and handover
- [ ] Point DNS for anchorlandscapes.com at Vercel (after checking that the existing email/MX records are kept).
- [ ] Submit the sitemap in Search Console and verify the redirects in production.
- [ ] Handover guide (PDF or Loom): editing pages, adding a project with before/after, adding a town, reading leads.
- [ ] Transfer ownership of the repo, the Neon database, Vercel and Resend to Anchor. The 30-day support window starts.

---

## 9. Needed from the client (send at kickoff)

Priority items first:
1. **Logo files** (SVG/PNG) and any brand colours or fonts
2. **Project photos**: finished jobs, before/after where possible, plus town, date, duration, materials and challenges for each project
3. **Confirm the 10 towns** (proposed: Winnetka, Glencoe, Lake Forest, Highland Park, Evanston, Wilmette, Kenilworth, Northbrook, Glenview, Skokie)
4. **Budget brackets and timeline options** for the form
5. Client-written wording: homepage headline, Kevin and Jeffry bios, CTAs (he offered)
6. Real testimonials (with permission) or a Google Business Profile link
7. Phone, business email, address (public or not), hours, socials
8. Accounts in Anchor's name with us added: **Neon** (database), **Vercel** (or confirm we use his existing one), **GA4**, **Search Console**, **Google Ads** ID, and DNS access for anchorlandscapes.com
9. Should leads also go to **Jobber**? (Open since August, never answered.)
10. Who should get logins to the Studio

---

## 10. Open decisions

- **CMS: decided Payload (28 Nov 2026).** The deliverables document says Sanity; get Kevin's OK in chat, as was done for Alderline.
- **Hero media:** a still photo or a short muted loop video. Video only if the client has good footage; it costs LCP.
- **Light vs dark default:** the plan is dark, with occasional stone-coloured sections. We'll confirm with the homepage design.
