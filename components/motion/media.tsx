"use client";

import { useRef, type ReactNode } from "react";
import { EASE, MOTION_OK, gsap, useGSAP } from "./gsap";

/**
 * Hero photo: settles from a slight zoom on load. No parallax or scrim: the
 * client brief asks for restrained motion. Transform only.
 */
export function HeroMedia({ children, className }: { children: ReactNode; className?: string; curtain?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(ref.current!.querySelector("[data-hero-inner]"), { scale: 1.06 }, { scale: 1, duration: 1.8, ease: EASE });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      <div data-hero-inner className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}

/** Photo that fades in and settles from a slight zoom as it enters. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 88%", once: true } });
        tl.fromTo(ref.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: EASE });
        tl.fromTo(ref.current!.querySelector("[data-reveal-inner]"), { scale: 1.05 }, { scale: 1, duration: 1.4, ease: EASE }, 0);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <div data-reveal-inner className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}
