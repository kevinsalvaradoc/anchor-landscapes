import type { Metadata } from "next";
import { describe, pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { CtaBand } from "@/components/page/cta-band";
import { BeforeAfter } from "@/components/projects/before-after";
import { Gallery } from "@/components/projects/gallery";
import { ButtonLink } from "@/components/kit/button";
import { site } from "@/lib/content/site";

import { getProjects, getServices } from "@/lib/cms";

// Cache Components needs at least one param; with no real projects yet the
// placeholder slug resolves to a 404.
const PLACEHOLDER = "__none__";

// Every known slug is prerendered; only unknown slugs (404s) block.
export const instant = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.length > 0 ? projects.map((p) => ({ slug: p.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getProjects()).find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: `${p.title}, ${p.town} | Anchor Landscapes`, description: describe(p.scope ?? `${p.title} in ${p.town}, IL.`), path: `/projects/${p.slug}` });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const [projects, services] = await Promise.all([getProjects(), getServices()]);
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  const cats = p.services.map((s) => services.find((c) => c.slug === s)).filter((c) => c !== undefined);
  const facts = [
    p.investmentRange && { label: "Investment", value: p.investmentRange },
    p.completed && { label: "Completed", value: p.completed },
    p.duration && { label: "Duration", value: p.duration },
  ].filter((f): f is { label: string; value: string } => Boolean(f));
  const pairs = p.pairs ?? (p.before ? [{ before: p.before, after: p.after, caption: p.title }] : []);
  const related = projects.filter((x) => x.slug !== p.slug && x.services.some((s) => p.services.includes(s))).slice(0, 2);

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-4 pt-32 pb-16 md:px-8 md:pt-40 md:pb-24">
        <div className="flex flex-col gap-5">
          <Breadcrumbs items={[{ label: "Our Work", href: "/projects" }, { label: p.title, href: `/projects/${p.slug}` }]} />
          <h1 className="display max-w-[20ch] text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.02]">{p.title}</h1>
          <p className="text-lg text-dim">
            {p.town}, IL{cats.length > 0 ? `, ${cats.map((c) => c.title).join(", ")}` : ""}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-6">
          <div className="relative aspect-[4/3] overflow-hidden bg-surface lg:aspect-auto lg:min-h-[520px]">
            <Image src={p.after.src} alt={p.after.alt} fill preload fetchPriority="high" sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>
          <aside aria-labelledby="details-heading" className="flex flex-col gap-7 bg-surface p-7 md:p-9">
            <h2 id="details-heading" className="text-sm font-semibold text-heading">Project details</h2>
            {p.scope && <p className="font-heading text-[1.75rem] leading-snug font-medium text-heading">{p.scope}</p>}
            {facts.length > 0 && (
              <dl className="flex flex-col gap-3 border-t border-line pt-5">
                {facts.map((f) => (
                  <div key={f.label} className="flex justify-between gap-6 text-[15px]">
                    <dt className="text-dim">{f.label}</dt>
                    <dd className="text-right font-medium text-fg">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {p.vision && (
              <div className="flex flex-col gap-2 border-t border-line pt-5">
                <h3 className="font-heading text-[1.5rem] leading-tight font-medium text-heading">The homeowner&apos;s vision</h3>
                <p className="text-[15px] leading-relaxed text-fg">{p.vision}</p>
              </div>
            )}
            <ButtonLink href={site.consultationHref} className="mt-auto self-start">
              Discuss Your Own Project
            </ButtonLink>
          </aside>
        </div>
      </section>

      {(p.approach || p.result || (p.story && p.story.length > 0) || (p.materials && p.materials.length > 0) || p.challenges || p.plan) && (
        <section aria-labelledby="transformation-heading" className="border-t border-line">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
            <div className="flex flex-col gap-8">
              <h2 id="transformation-heading" className="display text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.04]">The transformation</h2>
              {p.story?.map((para) => (
                <p key={para} className="max-w-[60ch] text-lg leading-relaxed text-dim">{para}</p>
              ))}
              {p.approach && (
                <div className="flex flex-col gap-2 border-t border-line pt-5">
                  <h3 className="text-sm font-semibold text-heading">Design approach</h3>
                  <p className="max-w-[60ch] text-[17px] leading-relaxed text-fg">{p.approach}</p>
                </div>
              )}
              {p.result && (
                <div className="flex flex-col gap-2 border-t border-line pt-5">
                  <h3 className="text-sm font-semibold text-heading">Finished result</h3>
                  <p className="max-w-[60ch] text-[17px] leading-relaxed text-fg">{p.result}</p>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-10">
              {p.challenges && (
                <div className="border-t border-line pt-5">
                  <h3 className="mb-3 text-sm font-semibold text-heading">The challenge</h3>
                  <p className="text-base leading-relaxed text-fg">{p.challenges}</p>
                </div>
              )}
              {p.materials && p.materials.length > 0 && (
                <div className="border-t border-line pt-5">
                  <h3 className="mb-3 text-sm font-semibold text-heading">Materials</h3>
                  <ul className="flex flex-wrap gap-2">
                    {p.materials.map((m) => (
                      <li key={m} className="border border-fg/25 px-3 py-2 text-[15px] text-fg">{m}</li>
                    ))}
                  </ul>
                </div>
              )}
              {p.plan && (
                <figure className="border-t border-line pt-5">
                  <div className="relative aspect-[4/3] bg-surface">
                    <Image src={p.plan.src} alt={p.plan.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain" />
                  </div>
                  <figcaption className="mt-3 text-sm text-dim">The design drawing</figcaption>
                </figure>
              )}
            </div>
          </div>
        </section>
      )}

      {pairs.length > 0 && (
        <section aria-labelledby="ba-heading" className="border-y border-line bg-surface">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-20 md:px-8 md:py-24">
            <h2 id="ba-heading" className="display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08]">Before and after</h2>
            {pairs.map((pair) => (
              <BeforeAfter key={pair.after.src} before={pair.before} after={pair.after} caption={pair.caption} sizes="(min-width: 1440px) 1376px, 100vw" />
            ))}
          </div>
        </section>
      )}

      {p.gallery && p.gallery.length > 0 && (
        <section aria-labelledby="gallery-heading" className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 md:py-28">
          <h2 id="gallery-heading" className="display mb-10 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08]">Gallery</h2>
          <Gallery photos={p.gallery} />
        </section>
      )}

      {p.testimonial && (
        <section className="mx-auto max-w-[1100px] px-4 py-16 md:px-8">
          <figure className="flex flex-col gap-5 border-t border-line pt-8">
            <blockquote className="display text-[clamp(1.5rem,2.6vw,2.2rem)] leading-snug">&ldquo;{p.testimonial.quote}&rdquo;</blockquote>
            <figcaption className="text-[15px] text-dim">
              {p.testimonial.name}
              {p.testimonial.town ? `, ${p.testimonial.town}` : ""}
            </figcaption>
          </figure>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mx-auto max-w-[1440px] px-4 py-16 md:px-8">
          <h2 id="related-heading" className="mb-6 text-sm text-dim">More projects like this</h2>
          <ul className="grid gap-8 md:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/projects/${r.slug}`} className="group flex flex-col gap-3">
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Image src={r.after.src} alt={r.after.alt} fill sizes="50vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]" />
                  </span>
                  <span className="display text-lg group-hover:text-accent-fg">{r.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand heading="Want something like this?" />
    </>
  );
}
