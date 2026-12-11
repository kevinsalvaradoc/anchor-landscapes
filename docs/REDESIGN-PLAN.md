# Redesign plan: client brief of 5 Dec 2026 (revision round 1)

Source: `docs/brief/anchor-brief-2026-12-05.txt` (+ `.docx`, mockups `docs/brief/mock-*.jpg`, private: Skyline photos, never publish).
The contract (`~/Downloads/Anchor_Landscapes_Website_Deliverables.docx`) stays the governing scope. The brief is "creative reference, not rigid design"; refine, do not rebuild.

## What the brief changes

| Area | Now | Brief |
|---|---|---|
| Palette | Dark navy, leaf green action | Light: ivory #F4F1E9, forest #233D32, charcoal #26312B, sage #788878 |
| Type | Satoshi | Cormorant Garamond headings, Manrope body |
| Motion | Heavy GSAP (pins, pan, stack, marquee, scrub) | Restrained; no heavy effects; elaborate animation not required |
| Home | Hero, intro, pan, projects, stack, testimonials, marquee, FAQ, CTA | Split hero (forest panel + photo) → trust strip → featured services → real projects → why Anchor → 5-step process → reviews → service areas + compact FAQ → CTA |
| Nav | Services, Projects, Process, About, Service Areas | Services, Our Work, Our Process, About, Service Areas + Request a Consultation; Snow & Ice in footer/mobile menu only; phone easy to reach |
| Wording | "One team designs and builds" (~30x) | No in-house-only claims; one point of contact, coordinated qualified trades |
| Process | Consultation, Design, Proposal, Build, Walkthrough | Consultation, Design & Planning, Proposal, Construction, Walkthrough; no fixed durations, no unlimited revisions |
| Service pages | Current template | Hero + CTA → benefits → options/scope → work/process → 3 to 6 FAQs → related services and towns → CTA |
| Case study | Basic project fields | Title, town, scope, vision, design approach, materials, result, gallery, optional before/after, investment range, duration, testimonial; hide unused |
| Form | 3 steps, old budget bands | Same 3 steps; new bands (Under $10k ... $200k+, Not sure); services incl. "Complete outdoor transformation", "Design guidance"; up to 8 photos; private photo storage |

## Phases

### Phase R1: Foundation (theme, type, motion, header/footer) ✅ done 5 Dec
1. Update PRODUCT.md, the impeccable direction contract and CLAUDE.md for the new direction.
2. Tokens: light ivory canvas, forest, charcoal, sage; contrast checked (AA).
3. Fonts: Cormorant Garamond (display) + Manrope (body), self-hosted via next/font.
4. Motion: remove pinned/scrub/stack/marquee/pan; keep short fades and image reveals; keep Lenis only if it stays light.
5. Header (new nav labels, phone, CTA), mobile menu (Snow & Ice link), footer.
Done when: every page renders in the new theme with no broken layout.

### Phase R2: Homepage (brief order and copy) ✅ done 5 Dec
Hero "Outdoor living, thoughtfully designed." split layout; trust strip (Thoughtful Design, Quality Craftsmanship, Dedicated Project Management); "Designed for the way you live." featured services; gated projects; why Anchor; 5-step process; gated reviews; service areas + compact FAQ; final CTA "Let's create something beautiful."

### Phase R3: Wording and process sweep ✅ done 5 Dec
Remove in-house claims sitewide (content files, town copy, SEO descriptions); new process names; "Our Work" labels; lifestyle-first copy.

### Phase R4: Service, category and town templates ✅ done 5 Dec
Brief page structure; 3 to 6 FAQs per page; related services and towns blocks.

### Phase R5: Our Work, case studies, About ✅ done 5 Dec (founder section waits for Kevin)
Case-study CMS fields and template; About founder-led layout (data-gated until Kevin supplies story/photo).

### Phase R6: Consultation form ✅ code done 5 Dec (private store needs creating)
New budget bands and service list (CMS + defaults + migration); photos max 8; private Blob storage with signed access for Anchor.

### Phase R7: QA and deploy (local QA ✅ 5 Dec: 37 pages clean, no broken links, Lighthouse desktop 100 / mobile 97 to 100, a11y 100 after heading fix; deploy waits for approval)
Responsive (320 to 1440), a11y, reduced motion, Lighthouse, 37-page crawl, form end to end; deploy; message Kevin.

## Waiting on Kevin (does not block the phases)
Final colors/fonts sign-off, real photos, founder story and photo, verified reviews, Payload instead of Sanity, budget bands confirmation, Google access, DNS.
