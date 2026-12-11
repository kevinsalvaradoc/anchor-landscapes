import { jsonLd } from "@/lib/seo";
import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/lib/content/site";

export type Crumb = { label: string; href: string };

/** Visible breadcrumb trail plus BreadcrumbList structured data. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${site.url}${c.href === "/" ? "" : c.href}`,
    })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-dim">
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1.5">
            {i > 0 && <CaretRight size={12} aria-hidden />}
            {i === all.length - 1 ? (
              <span aria-current="page" className="text-fg">{c.label}</span>
            ) : (
              <Link href={c.href} className="inline-flex min-h-11 items-center hover:text-fg">{c.label}</Link>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </nav>
  );
}
