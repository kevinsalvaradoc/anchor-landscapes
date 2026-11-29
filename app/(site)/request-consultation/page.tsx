import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Envelope, Phone } from "@phosphor-icons/react/dist/ssr";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { site } from "@/lib/content/site";
import { getServices, getTowns } from "@/lib/cms";

export const metadata: Metadata = pageMeta({
  title: "Request a Consultation | Anchor Landscapes",
  description: "Tell us about your outdoor project on Chicago's North Shore and we will set up a time to walk the property with you.",
  path: "/request-consultation",
});

const next = [
  { title: "We review your request", body: "We look at the project, the address and any photos you sent." },
  { title: "We call you", body: "To talk it through and set a time to visit." },
  { title: "We walk the property", body: "With you, before anything is drawn." },
];

export default async function ConsultationPage() {
  const [services, towns] = await Promise.all([getServices(), getTowns()]);
  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-32 pb-24 md:px-8 md:pt-40 md:pb-32">
      <Breadcrumbs items={[{ label: "Request a Consultation", href: "/request-consultation" }]} />
      <div className="mt-10 grid gap-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)] lg:gap-20">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h1 className="display max-w-[16ch] text-[clamp(2.6rem,5vw,4.5rem)] leading-[1] text-fg">Request a consultation.</h1>
            <p className="max-w-[52ch] text-lg leading-relaxed text-dim">
              A few details about the project and the property, and we will set up a time to walk it with you.
            </p>
          </div>
          <ConsultationForm services={services} towns={towns.map((t) => t.name)} />
        </div>

        <aside className="lg:pt-2">
          <div className="sticky top-28 flex flex-col gap-8 border border-line bg-surface p-6 md:p-8">
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-medium tracking-tight text-fg">What happens next</h2>
              <ol className="flex flex-col">
                {next.map((n, i) => (
                  <li key={n.title} className="grid grid-cols-[2rem_1fr] gap-y-1 border-t border-line py-4">
                    <span className="text-sm text-dim">{i + 1}</span>
                    <span className="font-medium text-fg">{n.title}</span>
                    <span className="col-start-2 text-[15px] leading-relaxed text-dim">{n.body}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col gap-3 border-t border-line pt-6">
              <p className="text-[15px] text-dim">Rather talk now?</p>
              <a href={site.phone.href} className="flex items-center gap-2 text-lg font-medium tabular-nums text-fg hover:text-accent-fg">
                <Phone size={20} aria-hidden />
                {site.phone.display}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-[15px] text-fg hover:text-accent-fg">
                <Envelope size={18} aria-hidden />
                {site.email}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
