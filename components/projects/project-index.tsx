"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectSummary, ServiceCategory } from "@/lib/content/site";

/** Projects grid with a category filter. Only real projects reach this component. */
export function ProjectIndex({ projects, categories }: { projects: ProjectSummary[]; categories: ServiceCategory[] }) {
  const [filter, setFilter] = useState<string>("all");
  const used = categories.filter((c) => projects.some((p) => p.services.includes(c.slug)));
  const shown = filter === "all" ? projects : projects.filter((p) => p.services.includes(filter));

  return (
    <div className="flex flex-col gap-10">
      {used.length > 1 && (
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {[{ slug: "all", title: "All projects" }, ...used].map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={filter === c.slug}
              onClick={() => setFilter(c.slug)}
              className="h-10 border border-line px-4 text-[15px] text-fg transition-colors duration-150 hover:border-fg aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-canvas"
            >
              {c.title}
            </button>
          ))}
        </div>
      )}
      <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {shown.map((p, i) => (
          <li key={p.slug} className={i % 3 === 0 ? "md:col-span-2" : ""}>
            <Link href={`/projects/${p.slug}`} className="group flex flex-col gap-4">
              <span className={`relative block overflow-hidden bg-surface ${i % 3 === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                <Image
                  src={p.after.src}
                  alt={p.after.alt}
                  fill
                  sizes={i % 3 === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </span>
              <span className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <span className="display text-xl text-fg group-hover:text-accent-fg">{p.title}</span>
                <span className="shrink-0 text-sm text-dim">{p.town}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
