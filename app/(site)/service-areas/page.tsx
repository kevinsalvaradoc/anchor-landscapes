import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { Fade } from "@/components/motion/reveal";

import { getTowns } from "@/lib/cms";

export const metadata: Metadata = pageMeta({
  title: "Communities We Serve: Chicago's North Shore | Anchor Landscapes",
  description: "Landscape design and construction across Chicago's North Shore, from Evanston and Wilmette to Highland Park and Lake Forest, with one team from concept to completion.",
  path: "/service-areas",
});

export default async function ServiceAreasPage() {
  const towns = await getTowns();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Communities", href: "/service-areas" }]}
        title="Proudly Serving Chicago's North Shore."
        summary="Thoughtful outdoor design and construction in these ten communities and the towns around them. If yours is close by, ask us."
        photo={{ src: "/images/placeholder/installation.webp", alt: "Terraced planting beds above a level lawn", width: 2400, height: 1800, placeholder: true }}
      />
      <section aria-label="Towns" className="mx-auto max-w-[1440px] px-4 py-28 md:px-8 md:py-36">
        <Fade as="ul" group className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {towns.map((t) => (
            <li key={t.slug} className="border-b border-line sm:odd:border-r lg:odd:border-r-0 lg:[&:not(:nth-child(3n))]:border-r">
              <Link href={`/service-areas/${t.slug}`} className="group flex min-h-20 items-center justify-between gap-4 px-1 py-5 sm:px-6">
                <span className="flex flex-col gap-0.5">
                  <span className="font-heading text-[1.75rem] leading-tight font-medium text-heading transition-colors group-hover:text-accent-fg">{t.name}</span>
                  <span className="text-sm text-dim">{t.county}</span>
                </span>
                <ArrowUpRight size={18} aria-hidden className="shrink-0 text-dim transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-fg" />
              </Link>
            </li>
          ))}
        </Fade>
      </section>
      <CtaBand heading="Close to one of these towns?" body="We work across the North Shore and nearby suburbs. Send us your address and we will confirm." />
    </>
  );
}
