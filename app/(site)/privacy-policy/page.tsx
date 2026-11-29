import { Fade, SplitReveal } from "@/components/motion/reveal";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { site } from "@/lib/content/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy | Anchor Landscapes",
  description: "How Anchor Landscapes collects, uses and protects the information you submit through this website, including consultation requests.",
  path: "/privacy-policy",
});

// Draft for Kevin to review. Not legal advice.
const sections = [
  { h: "Information we collect", p: ["When you request a consultation we collect what you enter: your name, email, phone number, project address, the services you are interested in, budget and timeline ranges, your project description and any photos you upload.", "Like most websites, we also collect basic usage information such as pages visited and the device and browser used, through analytics cookies."] },
  { h: "How we use it", p: ["We use your request to contact you, plan a consultation and prepare a proposal. We use analytics to understand how the website is used and to measure our advertising.", "We do not sell your personal information."] },
  { h: "Who we share it with", p: ["We use service providers to run this website and handle your request: website hosting, email delivery, content management and file storage, and Google for analytics and advertising measurement. They process information only to provide those services to us."] },
  { h: "Cookies", p: ["Analytics and advertising cookies help us see which pages and ads bring visitors. You can block or delete cookies in your browser settings."] },
  { h: "How long we keep it", p: ["We keep consultation requests for as long as we need them to respond to you and for our business records, then delete them."] },
  { h: "Your choices", p: [`To ask what information we hold about you, or to have it corrected or deleted, email ${site.email}.`] },
  { h: "Changes", p: ["We may update this policy. The date below shows when it last changed."] },
];

export default function PrivacyPage() {
  return (
    <article className="mx-auto flex max-w-[860px] flex-col gap-10 px-4 pt-32 pb-24 md:px-8 md:pt-40 md:pb-32">
      <Breadcrumbs items={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />
      <SplitReveal as="h1" on="load" className="display text-[clamp(2.4rem,4.6vw,3.75rem)] leading-[1.05] text-fg">Privacy Policy</SplitReveal>
      {sections.map((s) => (
        <Fade as="section" key={s.h} className="flex flex-col gap-3 border-t border-line pt-6">
          <h2 className="text-xl font-medium text-fg">{s.h}</h2>
          {s.p.map((para) => (
            <p key={para} className="max-w-[68ch] text-base leading-relaxed text-dim">{para}</p>
          ))}
        </Fade>
      ))}
      <p className="text-sm text-dim">Last updated November 2026</p>
    </article>
  );
}
