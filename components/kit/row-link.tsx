import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

/**
 * Big index row: on hover a soft panel sweeps in from the left behind it, the
 * title eases right and the arrow nudges. Transform and color only.
 */
export function RowLink({ href, title, meta, children }: { href: string; title: ReactNode; meta?: ReactNode; children?: ReactNode }) {
  return (
    <Link href={href} className="group relative isolate grid items-center gap-3 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:gap-10">
      <span
        aria-hidden
        className="absolute inset-y-0 -inset-x-4 -z-10 origin-left scale-x-0 bg-surface transition-transform duration-400 ease-[var(--ease-out-strong)] group-hover:scale-x-100 md:-inset-x-6"
      />
      <span className="flex items-baseline gap-4">
        <span className="text-[clamp(2rem,3.8vw,3.4rem)] font-heading font-medium text-heading transition-[transform,color] duration-300 ease-[var(--ease-out-strong)] group-hover:translate-x-1.5 group-hover:text-accent-fg">
          {title}
        </span>
        {meta && <span className="text-sm text-dim">{meta}</span>}
      </span>
      {children ? <span className="max-w-[56ch] text-[15px] leading-relaxed text-dim">{children}</span> : <span className="hidden md:block" />}
      <span className="hidden size-12 place-items-center border border-line text-fg transition-[border-color,color] duration-500 group-hover:border-accent group-hover:text-accent-fg md:grid">
        <ArrowUpRight size={18} aria-hidden className="transition-transform duration-500 ease-[var(--ease-out-strong)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
