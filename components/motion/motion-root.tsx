"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";
/** Scroll position and direction, broadcast as `site:scroll` (mobile action bar). */
export type SiteScrollDetail = { scroll: number; direction: 1 | -1 | 0 };

/**
 * Lenis smooth scrolling on GSAP's ticker, so ScrollTrigger and Lenis share
 * one clock (no double rAF loops, no drift between scroll and scrubbed motion).
 * Re-broadcasts scroll position and direction as `site:scroll` for the header.
 * Touch devices keep native scrolling.
 */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    // Tell the boot script the motion layer is alive (see app/(site)/layout.tsx).
    document.documentElement.classList.add("motion-ready");
    // First landing page and campaign of the visit, for the consultation form.
    try {
      if (!sessionStorage.getItem("anchor-landing")) {
        sessionStorage.setItem("anchor-landing", window.location.pathname);
        sessionStorage.setItem("anchor-landing-query", window.location.search.slice(1));
      }
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const emit = (scroll: number, direction: number) =>
      window.dispatchEvent(new CustomEvent<SiteScrollDetail>("site:scroll", { detail: { scroll, direction: Math.sign(direction) as 1 | -1 | 0 } }));

    // Reduced motion: native scrolling, header stays put (HeaderShell still
    // knows when the page has left the top through its own sentinel).
    if (reduce) return;

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: true, autoRaf: false });
    // While scrolling, hover effects are paused (html.is-scrolling) so rows
    // gliding under a resting cursor don't flash one after another.
    const root = document.documentElement;
    let idle = 0;
    lenis.on("scroll", (l: Lenis) => {
      ScrollTrigger.update();
      emit(l.scroll, l.direction);
      root.classList.add("is-scrolling");
      window.clearTimeout(idle);
      idle = window.setTimeout(() => root.classList.remove("is-scrolling"), 180);
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
      window.clearTimeout(idle);
      root.classList.remove("is-scrolling");
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // After each navigation, let ScrollTrigger re-measure the new page.
  useEffect(() => {
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
