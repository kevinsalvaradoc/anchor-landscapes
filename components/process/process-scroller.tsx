"use client";

import { useRef } from "react";
import Image from "next/image";
import type { SitePhoto } from "@/lib/content/site";
import { EASE, MOTION_OK, gsap, useGSAP } from "@/components/motion/gsap";

type Step = { title: string; body: string; receive: string };

/**
 * The process as a pinned, scroll-driven walkthrough (desktop, motion allowed):
 * scrolling steps through the stages; text swaps, each stage's photo wipes up
 * over the last, the rail fills, and it snaps to each step.
 * Shown only at lg+ with JS and motion allowed (globals.css); ProcessList covers everything else.
 */
export function ProcessScroller({ steps, photos }: { steps: Step[]; photos: SitePhoto[] }) {
  const root = useRef<HTMLElement>(null);
  const buildFrom = 3;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const q = gsap.utils.selector(root);
        const panels = q("[data-step-panel]");
        const images = q("[data-step-image]");
        const inners = q("[data-step-inner]");
        const nodes = q("[data-step-node]");
        const fill = q("[data-rail-fill]");
        const n = steps.length;

        // Start: first step showing, the rest waiting below their masks.
        gsap.set(panels.slice(1), { autoAlpha: 0, yPercent: 30 });
        gsap.set(images.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(inners.slice(1), { scale: 1.18 });
        gsap.set(fill, { scaleY: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${(n - 1) * window.innerHeight}`,
            pin: true,
            pinType: "transform",
            scrub: 0.9,
            snap: { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.7 }, ease: "power2.inOut", delay: 0.05 },
            invalidateOnRefresh: true,
          },
        });

        for (let i = 1; i < n; i++) {
          const at = i - 1;
          const built = i >= buildFrom;
          tl.to(panels[i - 1], { autoAlpha: 0, yPercent: -30 }, at)
            .fromTo(panels[i], { autoAlpha: 0, yPercent: 30 }, { autoAlpha: 1, yPercent: 0 }, at + 0.15)
            .to(images[i], { clipPath: "inset(0% 0% 0% 0%)" }, at)
            .to(inners[i], { scale: 1 }, at)
            .to(inners[i - 1], { scale: 1.08, yPercent: -4 }, at)
            .to(fill, { scaleY: i / (n - 1), ease: "none" }, at)
            .to(nodes[i], { backgroundColor: built ? "var(--accent)" : "var(--fg)", borderColor: built ? "var(--accent)" : "var(--fg)", duration: 0.2 }, at + 0.8);
        }

        // Entrance as the section arrives, before the pin takes over.
        gsap.from(q("[data-step-enter]"), { autoAlpha: 0, y: 40, duration: 1.1, ease: EASE, stagger: 0.08, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Process in detail" className="process-scroller relative hidden h-[100dvh] overflow-hidden">
      <div className="mx-auto grid h-full max-w-[1440px] grid-cols-[auto_minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-14 px-8">
        {/* Rail: five nodes, filling as you go (ink for design, green for build) */}
        <div data-step-enter className="relative flex h-[56vh] flex-col justify-between">
          <div aria-hidden className="absolute top-0 bottom-0 left-[5px] w-px bg-line">
            <div
              data-rail-fill
              className="h-full w-full origin-top bg-[linear-gradient(to_bottom,var(--fg)_0%,var(--fg)_60%,var(--accent)_75%,var(--accent)_100%)]"
            />
          </div>
          {steps.map((s, i) => (
            <div key={s.title} className="relative flex items-center gap-4">
              <span data-step-node className={`size-[11px] border ${i === 0 ? "border-fg bg-fg" : "border-fg/40 bg-canvas"}`} />
              <span className="text-sm tabular-nums text-dim">{String(i + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </div>

        {/* Text: one panel per step, stacked in the same grid cell */}
        <div data-step-enter className="grid">
          {steps.map((s, i) => (
            <article key={s.title} data-step-panel className="flex flex-col gap-7 [grid-area:1/1]">
              <span className={`text-sm ${i >= buildFrom ? "text-accent-fg" : "text-dim"}`}>
                {i >= buildFrom ? "Build" : "Design"} / Stage {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="display text-[clamp(2.75rem,4.8vw,4.5rem)] leading-[0.98] text-fg">{s.title}</h2>
              <p className="max-w-[44ch] text-lg leading-relaxed text-dim">{s.body}</p>
              <div className="max-w-[44ch] border-t border-line pt-5">
                <p className="mb-1.5 text-sm text-dim">What you receive</p>
                <p className="text-base text-fg">{s.receive}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Photos: each stage wipes up over the last */}
        <div data-step-enter className="relative aspect-[4/5] max-h-[78vh] w-full overflow-hidden bg-surface">
          {steps.map((s, i) => {
            const photo = photos[i % photos.length];
            return (
              <div key={s.title} data-step-image className="absolute inset-0 overflow-hidden" style={{ zIndex: i }}>
                <div data-step-inner className="absolute inset-0">
                  <Image src={photo.src} alt={photo.alt} fill sizes="45vw" className="object-cover" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
