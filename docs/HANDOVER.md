# Anchor Landscapes website: editing guide

Everything on the website is edited at **yoursite.com/admin**. Log in with your email and password. Changes appear on the live site a few seconds after you click **Save** or **Publish**.

The menu on the left has four groups:

| Group | What's in it |
|---|---|
| **Pages** | Home page, Town pages |
| **Services** | Service categories (7), Service pages (12) |
| **Content** | Projects, Testimonials, Photos |
| **Leads** | Consultation requests from the website form |

---

## 1. Reading consultation requests (leads)

1. Open **Leads → Consultation requests**. The newest are at the top.
2. Click a request to see:
   - the address, services, budget and timeline
   - the description
   - photo links
   - where the visitor came from (landing page, campaign)
3. Use **Status** in the sidebar to track it: New → Contacted → Site visit → Quoted → Won or Lost.
4. Add your own notes in **Internal notes**. Only signed-in admins can see them.
5. To download a spreadsheet of leads, use the **Export** button on the list page.

The website saves every request before sending the email, so nothing is lost even if an email fails.

## 2. Adding a project (with before and after photos)

Projects stay hidden from the website until real ones are added. They appear on "Our Work", on the homepage and on the matching town page.

1. **Content → Projects → Create new.**
2. Fill in:
   - **Title**
   - **Town**: the town only, never the street address
   - **Services**
   - **Scope**: one or two sentences
3. Optional fields, which stay hidden when empty:
   - Homeowner's vision
   - Design approach
   - Finished result
   - Materials
   - Completed date
   - How long it took
   - Investment range: only if the homeowner agreed
4. **Main photo (finished):** required. Upload a large, sharp photo.
5. **Before and after pairs:** add the same spot from the same angle, before and after.
6. **Gallery:** any extra photos.
7. Tick **Homeowner agreed to publish these photos and details**. Without this tick the project never shows on the site.
8. Tick **Show on the homepage** for your best projects.
9. Click **Publish**. Use **Save draft** to keep working on it privately.

**Photos:** when you upload a photo, write a short **Description (alt text)** of what it shows, for example "Bluestone patio with a cedar pergola in a Winnetka backyard". This helps Google and visitors who use screen readers.

## 3. Adding a review

1. **Content → Testimonials → Create new.**
2. Paste the real review, the customer's name and the town.
3. Tick **Real review, customer agreed to publish**. Only ticked reviews appear on the site.

Only add genuine reviews from real customers.

## 4. Editing the home page

**Pages → Home page.** You can change:
- **Headline and subheadline:** the first thing visitors read.
- **Hero photo:** the large photo beside the headline.
- **Trust strip:** the three short points under the hero.
- **Services heading.**
- **Why Anchor:** the heading, lead paragraph and four points.
- **Process steps:** the five steps.
- **Questions and answers.**
- **Final call to action:** the heading and text of the green band at the bottom.

## 5. Editing service pages

**Services → Service categories** (the 7 main services) and **Services → Service pages** (the 12 detailed pages). Each page has:
- **Summary:** the short line under the title (160 characters maximum).
- **Introduction:** the opening paragraphs.
- **Homeowner benefits:** three short points.
- **How the work is built, Materials, What affects the price** (service pages), or **What's included** (categories).
- **Often built together:** links to related services.
- **Questions and answers:** 3 to 6 is ideal.
- **SEO:** an optional custom Google title and description.

To add a new service page, choose its **Category**. The website link is created from the title automatically.

## 6. Editing town pages

**Pages → Town pages.** Each town has an introduction, notes, **Local content** and questions and answers.
- The **Local content** must be at least 300 words.
- Write about that town specifically. Never copy one town's text and only swap the name, because Google treats that as duplicate content.

To add a new town, create a new Town page. Its link follows the pattern `townname-il`.

## 7. Wording rules (please keep these)

- Only publish real projects, real reviews and facts you can confirm. Never invent numbers, awards or credentials.
- Don't mention licenses, insurance, Veteran-Owned status or years in business until they're confirmed and approved for the site.
- Describe Anchor as one point of contact that designs the project and manages construction with qualified trades.
- Don't use the long dash (—). Use a comma or a full stop instead.

## 8. Accounts and ownership

Everything is in Anchor's name:

| Service | Used for |
|---|---|
| Vercel (team "Alvarado Web Operations") | Hosting, deployments |
| Neon | The database (content and leads) |
| Vercel Blob | Uploaded photos |
| Resend | Form emails (team and customer) |
| GitHub `kevinsalvaradoc/anchor-landscapes` | The website code |
| Google Analytics, Search Console, Google Ads | Tracking, once the IDs are connected |

## 9. Backups and undo

- **Content:** Neon can restore the database to an earlier point in time. On the free plan this only covers a short recent window, so a paid plan gives a longer history. For a full copy you keep yourself, use **Export** on each list in /admin. Projects also keep earlier versions: open a project and use **Versions** to restore one.
- **Website code:** every deploy is kept on Vercel. If an update causes a problem, open the project on Vercel, choose an earlier deployment and click **Promote** to roll back instantly.

## Support

After launch there are 30 days of bug fixes and support. Send any issue through Fiverr with a screenshot and the page link.
