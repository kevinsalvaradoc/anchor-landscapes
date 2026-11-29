import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

type Variant = "primary" | "ghost" | "light";

const base =
  "group inline-flex h-12 items-center justify-center gap-3 whitespace-nowrap px-6 text-[15px] font-medium transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-out-strong)] active:scale-[0.98]";
const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-fg",
  ghost: "border border-fg/25 text-fg hover:border-fg/70 hover:bg-fg/5",
  light: "bg-fg text-canvas hover:bg-fg/85",
};

export function buttonClass(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

/** Label that rolls up on hover (a copy slides in from below). */
export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  children: ReactNode;
};

/** Square button link. Primary = the one action colour; ghost and light for secondary actions. */
export function ButtonLink({ variant = "primary", className = "", arrow = true, children, ...props }: ButtonLinkProps) {
  return (
    <Link {...props} className={buttonClass(variant, className)}>
      <Roll>{children}</Roll>
      {arrow && <ArrowRight size={16} aria-hidden className="transition-transform duration-300 ease-out group-hover:translate-x-1" />}
    </Link>
  );
}

/** Plain anchor styled as a button (phone numbers, mailto). */
export function ButtonAnchor({ variant = "ghost", className = "", children, ...props }: ComponentProps<"a"> & { variant?: Variant }) {
  return (
    <a {...props} className={buttonClass(variant, `tabular-nums ${className}`)}>
      <Roll>{children}</Roll>
    </a>
  );
}

/** Quiet text link: underline draws in and the arrow nudges on hover. */
export function TextLink({ href, children, className = "", external }: { href: string; children: ReactNode; className?: string; external?: boolean }) {
  const cls = `group inline-flex items-center gap-1.5 text-[15px] font-medium text-fg transition-colors duration-150 hover:text-accent-fg ${className}`;
  const inner = (
    <>
      <span className="draw">{children}</span>
      <ArrowUpRight size={15} aria-hidden className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
