import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { ImageReveal } from "@/components/motion/media";

import { getServices } from "@/lib/cms";

export const metadata: Metadata = pageMeta({
  title: "Landscape Design & Build Services | Anchor Landscapes",
  description: "Landscape design and build, outdoor kitchens, hardscaping, pergolas, decks, planting and fencing on Chicago's North Shore, managed by one team from design to completion.",
  path: "/services",
});

/** Directory order from the final revisions (10 Dec 2026): the flagship design-build card first and largest. */
const ORDER = ["landscape-design-build", "outdoor-kitchens-living", "hardscaping", "pergolas-cabanas", "decks-porches", "landscape-installation", "fencing-privacy"];

export default async function ServicesPage() {
  const all = await getServices();
  const rank = (slug: string) => (ORDER.indexOf(slug) + 1 || 99);
  const services = [...all].sort((a, b) => rank(a.slug) - rank(b.slug));
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }]}
        title="Thoughtfully Designed. Beautifully Built."
        summary="From complete outdoor transformations to individual improvements, discover design and construction services tailored to your home and lifestyle."
      />
      <section aria-label="Service categories" className="mx-auto max-w-[1440px] px-4 pb-28 md:px-8 md:pb-40">
        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {services.map((s, i) => {
            const flagship = i === 0;
            return (
              <li key={s.slug} className={`flex flex-col gap-5 ${flagship ? "md:col-span-2" : ""}`}>
                <Link href={s.href} className={`group flex flex-col gap-6 ${flagship ? "lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-12" : ""}`}>
                  {s.photo && (
                    <ImageReveal className={flagship ? "aspect-[16/9]" : "aspect-[5/4]"}>
                      <Image
                        src={s.photo.src}
                        alt={s.photo.alt}
                        fill
                        sizes={flagship ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 768px) 48vw, 100vw"}
                        className="object-cover transition-transform duration-700 ease-[var(--ease-out-strong)] group-hover:scale-[1.04]"
                      />
                    </ImageReveal>
                  )}
                  <span className="flex flex-col gap-3">
                    <span className={`font-heading font-medium text-heading transition-colors group-hover:text-accent-fg ${flagship ? "text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.05]" : "text-[clamp(1.85rem,3vw,2.6rem)]"}`}>{s.title}</span>
                    <span className="max-w-[46ch] text-[15px] leading-relaxed text-dim">{s.summary}</span>
                  </span>
                </Link>
                {s.subServices.length > 0 && (
                  <ul aria-label={`${s.title} services`} className={`flex flex-wrap gap-x-5 gap-y-1 ${flagship ? "lg:ml-[calc(60%+1.5rem)]" : ""}`}>
                    {s.subServices.map((x) => (
                      <li key={x.href}>
                        <Link href={x.href} className="group inline-flex min-h-11 items-center gap-1 text-[15px] font-medium text-fg hover:text-accent-fg">
                          <span className="draw">{x.title}</span>
                          <ArrowUpRight size={14} aria-hidden className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </section>
      <CtaBand heading="Not sure where to start?" />
    </>
  );
}
