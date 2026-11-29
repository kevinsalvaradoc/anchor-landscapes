"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { EASE, MOTION_OK, gsap, useGSAP } from "@/components/motion/gsap";

export type SiteScrollDetail = { scroll: number; direction: 1 | -1 | 0 };

/**
 * Fixed header: transparent over the top of the page, solid once scrolled,
 * tucks away while reading down and returns on the way up.
 * "Scrolled" comes from a sentinel (IntersectionObserver); direction from the
 * Lenis events MotionRoot re-broadcasts. Movement is a CSS transform.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // First load: logo, links and actions settle in from above, one after another.
  useGSAP(
    () => {
      const items = header.current!.querySelectorAll("[data-intro]");
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(items, { autoAlpha: 0, y: -14 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.05, delay: 0.35 });
      });
      return () => mm.revert();
    },
    { scope: header },
  );

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    if (sentinel.current) io.observe(sentinel.current);
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = (e: Event) => {
      const { scroll, direction } = (e as CustomEvent<SiteScrollDetail>).detail;
      if (direction === 0) return;
      setHidden(scroll > 240 && direction === 1);
    };
    window.addEventListener("site:scroll", onScroll);
    return () => window.removeEventListener("site:scroll", onScroll);
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-12" />
      <header
        ref={header}
        data-hidden={hidden}
        data-scrolled={scrolled}
        onFocusCapture={() => setHidden(false)}
        className="site-header fixed inset-x-0 top-0 z-40 border-b border-transparent data-[scrolled=true]:border-line data-[scrolled=true]:bg-canvas/80 data-[scrolled=true]:backdrop-blur-xl"
      >
        {children}
      </header>
    </>
  );
}
