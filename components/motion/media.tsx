"use client";

import { useRef, type ReactNode } from "react";
import { EASE, EASE_IN_OUT, MOTION_OK, gsap, ScrollTrigger, useGSAP } from "./gsap";

/**
 * Hero photo: a navy curtain lifts off it on load while it settles from a
 * slight zoom; then it drifts slower than the page as you scroll (parallax)
 * and a scrim deepens under the headline. Transform/opacity only.
 */
export function HeroMedia({ children, className, curtain = false }: { children: ReactNode; className?: string; curtain?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const inner = ref.current!.querySelector("[data-hero-inner]");
        const shade = ref.current!.querySelector("[data-hero-shade]");
        const cover = ref.current!.querySelector("[data-hero-curtain]");
        const intro = gsap.timeline();
        if (cover) intro.fromTo(cover, { yPercent: 0 }, { yPercent: -100, duration: 1.25, ease: EASE_IN_OUT }, 0);
        intro.fromTo(inner, { scale: 1.18 }, { scale: 1, duration: 2.4, ease: EASE }, cover ? 0.15 : 0);
        gsap.to(inner, { yPercent: 14, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
        if (shade) gsap.fromTo(shade, { opacity: 0 }, { opacity: 0.6, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      <div data-hero-inner className="absolute inset-0 will-change-transform">
        {children}
      </div>
      <div data-hero-shade className="pointer-events-none absolute inset-0 bg-canvas opacity-0" />
      {curtain && <div data-hero-curtain aria-hidden className="hero-curtain pointer-events-none absolute inset-0 bg-canvas" />}
    </div>
  );
}

/** Photo that opens from a smaller window, settles its zoom, then keeps drifting slowly with scroll. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const inner = ref.current!.querySelector("[data-reveal-inner]");
        const drift = ref.current!.querySelector("[data-reveal-drift]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
        tl.fromTo(ref.current, { clipPath: "inset(12% 10% 12% 10%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: EASE_IN_OUT });
        tl.fromTo(inner, { scale: 1.22 }, { scale: 1, duration: 1.7, ease: EASE }, 0);
        gsap.fromTo(drift, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <div data-reveal-drift className="absolute -inset-y-[7%] inset-x-0">
        <div data-reveal-inner className="absolute inset-0">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Photo that drifts inside its frame while the page scrolls (parallax). */
export function Parallax({ children, className, amount = 8, fill = false }: { children: ReactNode; className?: string; amount?: number; fill?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(ref.current!.firstElementChild, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={`${fill ? "absolute inset-0" : "relative"} overflow-hidden ${className ?? ""}`}>
      <div className="absolute -inset-y-[10%] inset-x-0">{children}</div>
    </div>
  );
}

/**
 * Pinned horizontal gallery (desktop): vertical scroll pans the track
 * sideways; photos glide inside their cards as they cross the screen and the
 * row leans a little with scroll speed. Below lg it is a native swipeable row.
 */
export function HorizontalPan({ children, intro }: { children: ReactNode; intro?: ReactNode }) {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Cards rise into the row as the section arrives (all sizes).
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          track.current!.querySelectorAll("[data-pan-card]"),
          { autoAlpha: 0, y: 70 },
          { autoAlpha: 1, y: 0, duration: 1.2, ease: EASE, stagger: 0.07, scrollTrigger: { trigger: wrap.current, start: "top 70%", once: true } },
        );
      });
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth;
        const progress = wrap.current!.querySelector("[data-pan-progress]");
        const setProgress = progress ? gsap.quickSetter(progress, "scaleX") : null;
        const lean = gsap.quickTo(track.current, "skewX", { duration: 0.5, ease: "power3.out" });
        const pan = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          // pinType "transform": pins without switching to position: fixed, so the
          // section never jumps in layout (no CLS); Lenis keeps it in step.
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            pinType: "transform",
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              lean(gsap.utils.clamp(-4, 4, self.getVelocity() / -400));
              setProgress?.(self.progress);
            },
            onToggle: (self) => !self.isActive && lean(0),
          },
        });
        // Each photo glides against the pan while its card crosses the screen.
        gsap.utils.toArray<HTMLElement>("[data-pan-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -10 },
            { xPercent: 10, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: pan, start: "left right", end: "right left", scrub: true } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: wrap },
  );
  return (
    <section ref={wrap} className="relative overflow-hidden lg:flex lg:h-[100dvh] lg:flex-col lg:justify-center">
      {intro}
      <div
        ref={track}
        className="flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:scroll-px-8 md:px-8 lg:snap-none lg:gap-6 lg:overflow-visible lg:pb-0 lg:will-change-transform"
      >
        {children}
      </div>
      {/* Where you are along the row (desktop, while pinned) */}
      <div aria-hidden className="mx-auto mt-12 hidden w-full max-w-[1440px] px-8 lg:block">
        <div className="h-px bg-line">
          <div data-pan-progress className="h-px origin-left scale-x-0 bg-fg/70" />
        </div>
      </div>
    </section>
  );
}

/** Cards that pin and stack; each one settles back as the next arrives. */
export function StackCards({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
        // The step counter beside the stack follows the card in front.
        const section = ref.current!.closest("section");
        const counter = section?.querySelector<HTMLElement>("[data-stack-counter]");
        const bar = section?.querySelector<HTMLElement>("[data-stack-bar]");
        const show = (i: number) => {
          if (counter) {
            const label = String(i + 1).padStart(2, "0");
            if (counter.textContent !== label) {
              gsap.fromTo(counter, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: EASE });
              counter.textContent = label;
            }
          }
          if (bar) gsap.to(bar, { scaleY: (i + 1) / cards.length, duration: 0.6, ease: EASE });
        };
        cards.forEach((card, i) => {
          ScrollTrigger.create({ trigger: card, start: "top 55%", onEnter: () => show(i), onLeaveBack: () => show(Math.max(0, i - 1)) });
          const next = cards[i + 1];
          // Each card rises into its slot as it arrives...
          gsap.fromTo(card, { y: 80 }, { y: 0, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top 70%", scrub: true } });
          if (!next) return;
          // ...and settles back as the next one covers it.
          gsap.to(card, {
            scale: 0.92,
            filter: "brightness(0.45)",
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 18%", scrub: true },
          });
        });
        ScrollTrigger.refresh();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return <div ref={ref} className="flex flex-col gap-6">{children}</div>;
}

/**
 * Endless row (town names). Drifts on its own; scrolling speeds it up and
 * flips its direction with the scroll, then it eases back to its cruise.
 */
export function KineticMarquee({ children, speed = 60 }: { children: ReactNode; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const track = ref.current!.firstElementChild as HTMLElement;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: speed, repeat: -1 });
        let dir = 1;
        const st = ScrollTrigger.create({
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            if (Math.abs(v) < 20) return;
            dir = v > 0 ? 1 : -1;
            gsap.to(loop, { timeScale: dir * gsap.utils.clamp(1, 6, Math.abs(v) / 250), duration: 0.2, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: "power2.out" });
          },
        });
        const pause = () => gsap.to(loop, { timeScale: 0, duration: 0.6, overwrite: true });
        const resume = () => gsap.to(loop, { timeScale: dir, duration: 0.6, overwrite: true });
        const el = ref.current!;
        // Pauses for hover and for keyboard focus (a moving link can't be read or tabbed to).
        el.addEventListener("pointerenter", pause);
        el.addEventListener("pointerleave", resume);
        el.addEventListener("focusin", pause);
        el.addEventListener("focusout", resume);
        return () => {
          st.kill();
          el.removeEventListener("pointerenter", pause);
          el.removeEventListener("pointerleave", resume);
          el.removeEventListener("focusin", pause);
          el.removeEventListener("focusout", resume);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:[mask-image:none]">
      <div className="flex w-max will-change-transform motion-reduce:w-full">{children}</div>
    </div>
  );
}

/** Button wrapper that leans slightly toward the pointer (fine pointers only). */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, () => {
        const el = ref.current!;
        const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
        const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - (r.left + r.width / 2)) * strength);
          y((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const leave = () => {
          x(0);
          y(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <span ref={ref} className="inline-flex">
      {children}
    </span>
  );
}
