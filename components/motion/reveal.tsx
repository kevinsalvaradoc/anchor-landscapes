"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { EASE, MOTION_OK, gsap, ScrollTrigger, SplitText, useGSAP } from "./gsap";

type SplitProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  /** "load": plays on mount (heroes). "scroll": plays when it enters the viewport. */
  on?: "load" | "scroll";
  /** "lines" (default) rises line by line; "chars" rises letter by letter within each masked line. */
  by?: "lines" | "chars";
  /** Load-time entrances on phones cost first paint; with desktopOnly, phones show the text immediately. */
  desktopOnly?: boolean;
  delay?: number;
};

/** Headline that rises from behind a mask, by line or by letter. */
export function SplitReveal({ as: Tag = "h2", children, className, id, on = "scroll", by = "lines", delay = 0, desktopOnly = false }: SplitProps) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(desktopOnly ? `${MOTION_OK} and (min-width: 768px)` : MOTION_OK, () => {
        const split = SplitText.create(el, {
          type: by === "chars" ? "lines,words,chars" : "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            by === "chars"
              ? gsap.from(self.chars, {
                  yPercent: 115,
                  rotate: 6,
                  duration: 1.1,
                  ease: EASE,
                  stagger: { each: 0.022 },
                  delay,
                  scrollTrigger: on === "scroll" ? { trigger: el, start: "top 85%", once: true } : undefined,
                })
              : gsap.from(self.lines, {
                  yPercent: 110,
                  duration: 1.15,
                  ease: EASE,
                  stagger: 0.09,
                  delay,
                  scrollTrigger: on === "scroll" ? { trigger: el, start: "top 85%", once: true } : undefined,
                }),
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

/** Oversized wordmark whose letters climb into place as it scrolls into view. */
export function WordmarkRise({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(ref.current!, { type: "words,chars", mask: "chars", aria: "none" });
        gsap.from(split.chars, {
          yPercent: 100,
          ease: "none",
          stagger: 0.05,
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom 85%", scrub: 0.6 },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <p ref={ref} aria-hidden className={className}>
      {children}
    </p>
  );
}

/**
 * Paragraph whose words brighten as it scrolls through the viewport. Words
 * start at a readable dim colour (3:1, large text) rather than near-invisible,
 * and screen readers get the plain sentence instead of split words.
 */
export function ScrubWords({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(ref.current!, { type: "words", wordsClass: "scrub-word", aria: "none" });
        gsap.fromTo(
          split.words,
          { color: "#6f7884" },
          { color: "#eef0ec", ease: "none", stagger: 0.04, scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 45%", scrub: 0.6 } },
        );
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <p className={className}>
      <span className="sr-only">{children}</span>
      <span ref={ref} aria-hidden>
        {children}
      </span>
    </p>
  );
}

type FadeProps = { as?: ElementType; children: ReactNode; className?: string; group?: boolean; delay?: number; y?: number; desktopOnly?: boolean };

/**
 * Element rising into place on enter. With `group`, each child reveals as it
 * enters the viewport (ScrollTrigger.batch), staggered with any siblings that
 * enter at the same moment, so long lists unfold as you scroll instead of
 * landing all at once.
 */
export function Fade({ as: Tag = "div", children, className, group = false, delay = 0, y = 28, desktopOnly = false }: FadeProps) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(desktopOnly ? `${MOTION_OK} and (min-width: 768px)` : MOTION_OK, () => {
        if (!group) {
          gsap.fromTo(el, { autoAlpha: 0, y }, { autoAlpha: 1, y: 0, duration: 1, ease: EASE, delay, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          return;
        }
        const items = Array.from(el.children) as HTMLElement[];
        gsap.set(items, { autoAlpha: 0, y });
        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.05, ease: EASE, stagger: 0.08, delay, overwrite: true }),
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

/**
 * Content that drifts up and fades as its section scrolls away (hero and page
 * headers), so the next section takes over cleanly instead of colliding.
 */
export function ScrollExit({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const section = ref.current!.closest("section") ?? ref.current!;
        gsap.to(ref.current, {
          yPercent: -18,
          autoAlpha: 0.15,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom 20%", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** A hairline that draws itself from the left when it enters (dividers, rails). */
export function DrawLine({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(ref.current, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: EASE, delay, scrollTrigger: { trigger: ref.current, start: "top 92%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return <span ref={ref} aria-hidden data-draw="" className={`block h-px origin-left ${className}`} />;
}

/** Children that pop in one after another (chips, tags): a small scale settle, no bounce. */
export function PopGroup({ as: Tag = "ul", children, className }: { as?: ElementType; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ref.current!.children,
          { autoAlpha: 0, scale: 0.92, y: 10 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.7, ease: EASE, stagger: 0.045, scrollTrigger: { trigger: ref.current, start: "top 90%", once: true } },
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
