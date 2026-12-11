# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Homeowners on Chicago's North Shore and nearby suburbs (proposed: Winnetka, Glencoe, Lake Forest, Highland Park, Evanston, Wilmette, Kenilworth, Northbrook, Glenview, Skokie; client to confirm). They are planning a significant outdoor project, such as a full backyard renovation, a patio, a driveway, a deck, a pergola or an outdoor kitchen, and want one company to take it from design to finished build. They arrive from Google search and Google Ads, often on mobile. Their job: judge whether Anchor can be trusted with a large, expensive project, see real finished work, and request a consultation.

## Product Purpose

Marketing and lead-qualification site for Anchor Landscapes, replacing the current WordPress site at anchorlandscapes.com. Every page leads to two actions: **Request a Consultation** (a qualifying form) and **Call (773) 312-5445**. Success means qualified consultation requests (address, services, budget, timeline, photos) arriving at support@anchorlandscapes.com and saved so none are lost, plus local search ranking through unique service and town pages.

## Positioning

A premium landscape **design and build** company for complete outdoor transformations, not a maintenance or lawn care company (client, 25 Nov 2026). The difference is a single point of contact for the whole outdoor project, from first design through final construction. Snow & Ice is a separate business, linked out to alvaradosnowremoval.com.

## Operating Context

- Contract: `~/Downloads/Anchor_Landscapes_Website_Deliverables.docx` (Fiverr order, $1,000, 30 days, started 26 Nov 2026). Build plan: `docs/PLAN.md`.
- Visual reference named by the client: https://skylinexteriors.com (premium, sophisticated, modern, elegant, timeless). Anchor must keep its own identity, not copy Skyline.
- The client checks View Page Source, so every page is server-rendered with its full text in the HTML.
- The client edits content himself in Payload CMS at /admin (services, towns, projects, photos, copy) and sees consultation requests there.
- Homepage design is approved by the client before the other pages are built. The contract includes 2 design revision rounds.
- The same client owns alderlineexteriors.com and alvaradosnowremoval.com (built by us). Leads for Anchor and Alvarado go to support@anchorlandscapes.com.

## Capabilities and Constraints

- Scope: 14 main pages, 12 SEO service pages, 10 town pages, privacy policy, plus one page per project. No reviews page, no snow page, no maintenance or lawn care.
- Services: Landscape Design & Build, Landscape Installation, Hardscaping, Fencing & Privacy, Decks & Porches, Pergolas & Cabanas, Outdoor Kitchens & Living, with sub-pages as listed in `docs/PLAN.md`.
- Consultation form: project address, multi-select services, budget range, timeline, description, optional photo uploads, spam protection, email notification, customer confirmation, lead storage.
- Tracking: GA4, Search Console, Google Ads conversions for form submissions and phone clicks.
- Undecided, pending Kevin: the 10 towns, budget brackets, hours, whether the street address is public, Jobber integration.

## Brand Commitments

- Name: Anchor Landscapes. Logo: the client's new files (10 Dec 2026), `docs/brief/2026-12-10/logos/`. Site uses the horizontal version, `public/brand/anchor-logo-horizontal.png` (charcoal "A" and ANCHOR, leaf green "LANDSCAPES"), with `-light` variants for forest panels and the mark alone for the favicon. The "Design • Build • Maintain" version is not used until Kevin confirms. A vector version is still needed.
- Contact: (773) 312-5445, support@anchorlandscapes.com, Chicago, Illinois.
- Kevin offered to supply the exact wording for the homepage headline, leadership bios and CTAs. Use his wording when it arrives.

## Evidence on Hand

- None yet: no real project photos, no testimonials, no vector logo (confirmed 27 Nov 2026).
- Stock photos are allowed only as clearly marked placeholders (`placeholder: true`) and are never presented as Anchor projects.
- Testimonials, project, before/after and stats sections are data-gated: they render only when real, verified data exists. Never invent reviews, review counts, project counts, years in business, awards or credentials.
- Do not claim **Veteran-Owned**, commercial work, licensing or insurance until Kevin confirms. Do not name the owners or the leadership until Kevin confirms.

## Product Principles

1. Show real work first. The finished transformation is the proof, so photography and case studies outrank copy.
2. One point of contact, design through build. Every page reinforces that Anchor handles the whole project.
3. Qualify, don't just collect. The form asks for what Anchor needs to decide on a site visit without feeling like paperwork.
4. Honest premium. Premium comes from restraint, craft and real results, never from invented numbers or pressure tactics.
5. The client can run it. Anything the client will want to change lives in Payload, not in code.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard navigation, visible focus, reduced motion respected, and all text readable without JavaScript. Mobile-first, with touch targets of at least 44px.
