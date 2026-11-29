import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { ImageReveal } from "@/components/motion/media";
import { site } from "@/lib/content/site";
import { getServices } from "@/lib/cms";

export const metadata: Metadata = {
  title: `Landscape Design & Build Services | ${site.name}`,
  description: "Landscape design and build, hardscaping, planting, fencing, decks, pergolas and outdoor kitchens on Chicago's North Shore.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }]}
        title="Everything outside the house, from one team."
        summary="Seven kinds of work, planned together and built by the same people."
      />
      <section aria-label="Service categories" className="mx-auto max-w-[1440px] px-4 pb-28 md:px-8 md:pb-40">
        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.slug} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <Link href={s.href} className="group flex flex-col gap-6">
                {s.photo && (
                  <ImageReveal className="aspect-[5/4]">
                    <Image
                      src={s.photo.src}
                      alt={s.photo.alt}
                      fill
                      sizes="(min-width: 768px) 48vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out-strong)] group-hover:scale-[1.04]"
                    />
                  </ImageReveal>
                )}
                <span className="flex flex-col gap-3">
                  <span className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-medium tracking-[-0.03em] text-fg transition-colors group-hover:text-accent-fg">{s.title}</span>
                  <span className="max-w-[46ch] text-[15px] leading-relaxed text-dim">{s.summary}</span>
                  {s.subServices.length > 0 && (
                    <span className="flex flex-wrap gap-2 pt-1">
                      {s.subServices.map((x) => (
                        <span key={x.href} className=" border border-line px-3 py-1 text-[13px] text-dim">
                          {x.title}
                        </span>
                      ))}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand heading="Not sure where to start?" body="Most projects touch more than one of these. Tell us what you have in mind and we will plan it as one." />
    </>
  );
}
