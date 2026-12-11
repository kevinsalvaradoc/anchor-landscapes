"use client";

/*
  Restrained motion (client brief, 5 Dec 2026: "light backgrounds, restrained
  animation, no heavy effects"). One authored moment per page: the hero
  headline rising line by line on load. Everything else is a short, quiet fade
  as it enters, or no motion at all. Each effect runs only under
  prefers-reduced-motion: no-preference; start states live in globals.css under
  html.js so nothing flashes and everything is visible without JS.
*/

import { useRef, type ElementType, type ReactNode } from "react";
import { EASE, MOTION_OK, gsap, ScrollTrigger, SplitText, useGSAP } from "./gsap";

type SplitProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  /** "load": the page's hero headline, rising line by line. "scroll": a quiet fade as it enters. */
  on?: "load" | "scroll";
  /** Kept for API compatibility; headlines always reveal by line. */
  by?: "lines" | "chars";
  /** Load-time entrances on phones cost first paint; with desktopOnly, phones show the text immediately. */
  desktopOnly?: boolean;
  delay?: number;
};

/** Heading reveal: line rise for the hero (on="load"), a soft fade for section headings. */
export function SplitReveal({ as: Tag = "h2", children, className, id, on = "scroll", delay = 0, desktopOnly = false }: SplitProps) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(desktopOnly ? `${MOTION_OK} and (min-width: 768px)` : MOTION_OK, () => {
        if (on === "scroll") {
          gsap.fromTo(el, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE, delay, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          return;
        }
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1, ease: EASE, stagger: 0.08, delay }),
        });
        gsap.set(el, { visibility: "visible" });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} id={id} {...(desktopOnly ? { "data-split-lg": "" } : { "data-split": "" })} className={className}>
      {children}
    </Tag>
  );
}



type FadeProps = { as?: ElementType; children: ReactNode; className?: string; group?: boolean; delay?: number; y?: number; desktopOnly?: boolean };

/**
 * Content settling into place as it enters. With `group`, children reveal as
 * they enter (ScrollTrigger.batch) with a short stagger.
 */
export function Fade({ as: Tag = "div", children, className, group = false, delay = 0, y = 16, desktopOnly = false }: FadeProps) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(desktopOnly ? `${MOTION_OK} and (min-width: 768px)` : MOTION_OK, () => {
        if (!group) {
          gsap.fromTo(el, { autoAlpha: 0, y }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE, delay, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
          return;
        }
        const items = Array.from(el.children) as HTMLElement[];
        gsap.set(items, { autoAlpha: 0, y });
        ScrollTrigger.batch(items, {
          start: "top 94%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.06, delay, overwrite: true }),
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <Tag
      ref={ref}
      className={className}
      {...(group ? { [desktopOnly ? "data-fade-group-lg" : "data-fade-group"]: "" } : { [desktopOnly ? "data-fade-lg" : "data-fade"]: "" })}
    >
      {children}
    </Tag>
  );
}


/** A hairline that draws itself from the left when it enters. */
export function DrawLine({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(ref.current, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: EASE, delay, scrollTrigger: { trigger: ref.current, start: "top 92%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return <span ref={ref} aria-hidden data-draw="" className={`block h-px origin-left ${className}`} />;
}

/** Children (links, chips) that fade in together with a short stagger. */
export function PopGroup({ as: Tag = "ul", children, className }: { as?: ElementType; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ref.current!.children,
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: EASE, stagger: 0.03, scrollTrigger: { trigger: ref.current, start: "top 92%", once: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} data-fade-group="" className={className}>
      {children}
    </Tag>
  );
}
