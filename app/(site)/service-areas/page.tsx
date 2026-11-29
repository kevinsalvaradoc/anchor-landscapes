import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { RowLink } from "@/components/kit/row-link";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { Fade } from "@/components/motion/reveal";

import { getTowns } from "@/lib/cms";

export const metadata: Metadata = pageMeta({
  title: "Service Areas: Chicago's North Shore | Anchor Landscapes",
  description: "Anchor Landscapes designs and builds outdoor spaces across Chicago's North Shore, from Evanston and Wilmette to Highland Park and Lake Forest.",
  path: "/service-areas",
});

export default async function ServiceAreasPage() {
  const towns = await getTowns();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Service Areas", href: "/service-areas" }]}
        title="Building across the North Shore."
        summary="We design and build in these towns and the communities around them. If yours is close by, ask us."
        photo={{ src: "/images/placeholder/installation.webp", alt: "Terraced planting beds above a level lawn", width: 2400, height: 1800, placeholder: true }}
      />
      <section aria-label="Towns" className="mx-auto max-w-[1440px] px-4 py-28 md:px-8 md:py-36">
        <Fade as="ul" group className="border-t border-line">
          {towns.map((t) => (
            <li key={t.slug} className="border-b border-line">
              <RowLink href={`/service-areas/${t.slug}`} title={t.name} meta={t.county}>
                {t.intro}
              </RowLink>
            </li>
          ))}
        </Fade>
      </section>
      <CtaBand heading="Close to one of these towns?" body="We work across the North Shore and nearby suburbs. Send us your address and we will confirm." />
    </>
  );
}
