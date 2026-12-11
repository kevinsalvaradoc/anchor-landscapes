import type { ReactNode } from "react";

/**
 * Small uppercase label above a section heading. Used because the client's
 * homepage reference (7 Dec 2026) labels every section this way; keep the
 * wording short and plain.
 */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-xs font-semibold tracking-[0.14em] text-accent-fg uppercase ${className}`}>{children}</p>;
}
