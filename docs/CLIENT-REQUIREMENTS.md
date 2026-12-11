# Anchor Landscapes: client requirements and status

Last updated 5 Dec 2026. Detailed plans: `docs/PLAN.md` (original build), `docs/LAUNCH-PLAN.md` (launch), `docs/REDESIGN-PLAN.md` (5 Dec brief).

## Order

- Fiverr order: $1,000, 30 days, started 26 Nov 2026.
- Contract: `~/Downloads/Anchor_Landscapes_Website_Deliverables.docx`. It remains the governing scope.
- 37 core pages: 14 main pages, 12 SEO service pages, 10 town pages, privacy policy, plus individual project pages.
- Included: 2 rounds of design revisions, homepage approval, and 30 days of support after launch.

## Client brief of 5 Dec 2026 (revision round 1)

Source: `docs/brief/anchor-brief-2026-12-05.docx` and mockups (`docs/brief/mock-*.jpg`). The mockups contain Skyline photos, which are a private reference only and must never be published.

Kevin's words:
- High-end, elegant, welcoming and easy to navigate, aimed at homeowners with larger design-and-build projects.
- The mockups are creative references, not rigid designs.
- Improve the existing site; don't overcomplicate it or rebuild it unnecessarily.

From the brief:
- **Look:** ivory #F4F1E9, forest #233D32, charcoal #26312B, sage #788878. Cormorant Garamond headings, Manrope body. Large photography, generous space.
- **Motion:** restrained animation, no clutter or heavy effects, no artificial urgency.
- **Homepage hero:** "Outdoor living, thoughtfully designed." with one Request a Consultation button. "Our Work" appears only when real projects exist.
- **Homepage order:** trust strip, featured services, real projects, why Anchor, the 5-step process, verified reviews, service areas with short FAQs, final call to action.
- **Menu:** Services, Our Work, Our Process, About, Service Areas, Request a Consultation. Snow & Ice in the footer and mobile menu only. Phone easy to reach.
- **Process:** Consultation, Design & Planning, Proposal, Construction, Walkthrough. No fixed durations, no unlimited revisions, no in-house-only claims.
- **Service template:** hero, homeowner benefits, options and scope, work and process, 3 to 6 FAQs, related services and towns, call to action.
- **Case studies:** title, town, scope, vision, approach, materials, result, gallery; optional before/after, approved investment range, verified duration and testimonial. Protect addresses and get consent.
- **About:** a genuine founder photo and a short founder-led story. Don't imply exclusively in-house crews.
- **Form:** 3 steps.
  - Services, including "Complete outdoor transformation" and "Design guidance".
  - Up to 8 photos.
  - Budget: Under $10k, $10k–<$25k, $25k–<$50k, $50k–<$100k, $100k–<$200k, $200k+, Not sure.
  - Timeline: ASAP, 1–3 months, 3–6 months, next season, flexible.
  - Contact details.
  - Private photo storage.
- **Not at launch:** project map, client portal, financing, a large blog, elaborate animation.

## What we have told Kevin

- 5 Dec 21:21: the brief fits the deliverables. We treat it as design revision 1, won't use the Skyline photos, and will share the update in 2 to 3 days.
- 5 Dec 22:14: the redesign is done, and the updated link is coming after final checks.
- Future paid ads (handled by Kevin's side) need lead generation and conversion tracking ready. The tracking code is built and waits for the account IDs.

## Revisions log

| Round | Date | Request | Result |
|---|---|---|---|
| Pre-approval | 27 to 29 Nov | Direction changes during the build ("Plan to Place", then dark premium, square corners, more motion) | Done; Kevin saw the dark version |
| **1 of 2** | 5 Dec | Simplified brief: light ivory and forest look, serif headings, restrained motion, new homepage order, wording, form | **Done and live 6 Dec**; waiting on Kevin's feedback |
| **2 of 2** | 7 Dec | Homepage reference PDF (`docs/brief/homepage-reference-2026-12-07.pdf`) as the primary visual reference: new hero copy, 4-point trust strip, expertise cards, selected work, About Anchor, circle process (Discover, Design, Plan, Build, Enjoy), centered sections with labels, forest footer; warmer evening photography; "you didn't use the right logo" | **Live 8 Dec** after full QA: 33/33 checks (navigation, mobile menu, keyboard, form end to end, axe on 6 pages at 2 widths), 36-page crawl clean, Lighthouse mobile 98 to 100 and desktop 100. Provisional wordmark until Kevin sends the logo files. Waiting on his feedback |

## Status

- **Live (6 Dec):** https://anchor-landscapes.vercel.app runs the redesign.
  - Production database migrated and copy upgraded.
  - The live crawl of all 37 pages is clean.
  - Still hidden from Google until launch.
- Done:
  - redesign phases R1 to R7
  - town copy
  - keyword list (`docs/SEO-KEYWORDS.md`)
  - old-URL redirects
  - handover guide (`docs/HANDOVER.md`)
  - design reference (`DESIGN.md`)

## Waiting on Kevin

0. **The correct logo files** (SVG or high-resolution PNG, plus a white version). He says the logo taken from the old website is wrong.
1. Feedback or approval of revision 1 (send him the link).
2. Confirmation of the final colours and fonts, and the budget bands.
3. Real project photos and details, a founder photo and story, verified reviews.
4. OK to use Payload instead of Sanity (the contract names Sanity).
5. Google Analytics, Search Console and Google Ads access; DNS at Hostinger; his admin email.
6. Confirmation of the service radius and the 10 towns, Veteran-Owned, and commercial work.

## Waiting on us or Malik

1. Private Blob store for form photos (needs OK; the code is ready).
2. Resend API key for form emails (needs OK).
3. Commit and push.

## Next steps

1. Send Kevin the live link for revision-1 review.
2. Apply his feedback (revision 2 if needed).
3. Once access arrives: tracking IDs, then launch on anchorlandscapes.com (`docs/LAUNCH-PLAN.md` Phase 4), then handover and 30 days of support.
