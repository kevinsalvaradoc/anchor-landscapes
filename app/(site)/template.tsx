"use client";

import { useRef } from "react";
import { EASE, MOTION_OK, gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";

let navigated = false;

/**
 * Re-mounts on every navigation: new pages glide in. The very first load
 * skips it (the hero has its own entrance).
 */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (!navigated) {
        navigated = true;
        return;
      }
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(ref.current, { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE, clearProps: "transform", onComplete: () => ScrollTrigger.refresh() });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return <div ref={ref}>{children}</div>;
}
