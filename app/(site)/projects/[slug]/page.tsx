import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { CtaBand } from "@/components/page/cta-band";
import { BeforeAfter } from "@/components/projects/before-after";
import { Gallery } from "@/components/projects/gallery";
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
  return {
    title: `${p.title}, ${p.town} | ${site.name}`,
    description: p.scope ?? `${p.title} in ${p.town}, IL, designed and built by Anchor Landscapes.`,
    alternates: { canonical: `/projects/${p.slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const [projects, services] = await Promise.all([getProjects(), getServices()]);
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  const cats = p.services.map((s) => services.find((c) => c.slug === s)).filter((c) => c !== undefined);
  const facts = [
    { label: "Location", value: `${p.town}, IL` },
    p.completed && { label: "Completed", value: p.completed },
    p.duration && { label: "Duration", value: p.duration },
    cats.length > 0 && { label: "Services", value: cats.map((c) => c.title).join(", ") },
  ].filter((f): f is { label: string; value: string } => Boolean(f));
  const pairs = p.pairs ?? (p.before ? [{ before: p.before, after: p.after, caption: p.title }] : []);
  const related = projects.filter((x) => x.slug !== p.slug && x.services.some((s) => p.services.includes(s))).slice(0, 2);

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-4 pt-32 pb-12 md:px-8 md:pt-40">
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: p.title, href: `/projects/${p.slug}` }]} />
          <h1 className="display max-w-[20ch] text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.03] text-fg">{p.title}</h1>
        </div>
        <div className="relative mx-auto aspect-[16/9] max-w-[1440px] md:aspect-[21/9]">
          <Image src={p.after.src} alt={p.after.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
        <dl className="mx-auto grid max-w-[1440px] grid-cols-2 border-t border-line md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 border-r border-b border-line px-4 py-4 md:px-8 md:border-b-0">
              <dt className="text-sm text-dim">{f.label}</dt>
              <dd className="text-sm font-medium text-fg">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-12 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <div className="flex flex-col gap-5">
          {p.scope && <p className="display max-w-[34ch] text-[clamp(1.5rem,2.2vw,2rem)] leading-snug text-fg">{p.scope}</p>}
          {p.story?.map((para) => (
            <p key={para} className="max-w-[60ch] text-lg leading-relaxed text-dim">{para}</p>
          ))}
        </div>
        <div className="flex flex-col gap-10">
          {p.challenges && (
            <div className="border-t border-line pt-5">
              <h2 className="mb-3 text-sm text-dim">The challenge</h2>
              <p className="text-base leading-relaxed text-fg">{p.challenges}</p>
            </div>
          )}
          {p.materials && p.materials.length > 0 && (
            <div className="border-t border-line pt-5">
              <h2 className="mb-3 text-sm text-dim">Materials</h2>
              <ul className="flex flex-wrap gap-2">
                {p.materials.map((m) => (
                  <li key={m} className="border border-line px-3 py-2 text-[15px] text-fg">{m}</li>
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
      </section>

      {pairs.length > 0 && (
        <section aria-labelledby="ba-heading" className="border-y border-line bg-surface">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-20 md:px-8 md:py-24">
            <h2 id="ba-heading" className="display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] text-fg">Before and after</h2>
            {pairs.map((pair) => (
              <BeforeAfter key={pair.after.src} before={pair.before} after={pair.after} caption={pair.caption} sizes="(min-width: 1440px) 1376px, 100vw" />
            ))}
          </div>
        </section>
      )}

      {p.gallery && p.gallery.length > 0 && (
        <section aria-labelledby="gallery-heading" className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 md:py-28">
          <h2 id="gallery-heading" className="display mb-10 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] text-fg">Gallery</h2>
          <Gallery photos={p.gallery} />
        </section>
      )}

      {p.testimonial && (
        <section className="mx-auto max-w-[1100px] px-4 py-16 md:px-8">
          <figure className="flex flex-col gap-5 border-t border-line pt-8">
            <blockquote className="display text-[clamp(1.5rem,2.6vw,2.2rem)] leading-snug text-fg">&ldquo;{p.testimonial.quote}&rdquo;</blockquote>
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
                  <span className="display text-lg text-fg group-hover:text-accent-fg">{r.title}</span>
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
