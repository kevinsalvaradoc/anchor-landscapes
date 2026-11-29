"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CaretDown, List, X } from "@phosphor-icons/react";
import { nav, site, type ServiceCategory } from "@/lib/content/site";
import { buttonClass } from "@/components/kit/button";
import { EASE, MOTION_OK, gsap } from "@/components/motion/gsap";

export function MobileMenu({ services }: { services: ServiceCategory[] }) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(panel.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: "power2.out" });
      gsap.fromTo(panel.current!.querySelectorAll("[data-menu-item]"), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: EASE, stagger: 0.04, delay: 0.05 });
    });
    return () => {
      mm.revert();
      lenis?.start();
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const link = "flex min-h-14 items-center text-[28px] font-medium tracking-tight text-fg";

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative z-10 grid size-11 place-items-center text-fg transition-colors hover:bg-fg/10"
      >
        {open ? <X size={22} /> : <List size={22} />}
      </button>

      <div
        id="mobile-menu"
        ref={panel}
        hidden={!open}
        onClickCapture={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        className="fixed inset-0 top-[72px] z-40 overflow-y-auto bg-canvas px-4 pt-6 pb-32"
      >
        <ul className="flex flex-col">
          <li data-menu-item>
            <details className="group">
              <summary className={`${link} cursor-pointer list-none justify-between [&::-webkit-details-marker]:hidden`}>
                Services
                <CaretDown size={20} aria-hidden className="text-dim transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <ul className="flex flex-col gap-4 pt-2 pb-6">
                {services.map((s) => (
                  <li key={s.slug} className="flex flex-col gap-2">
                    <Link href={s.href} className="text-lg font-medium text-fg">
                      {s.title}
                    </Link>
                    {s.subServices.length > 0 && (
                      <ul className="flex flex-col gap-1.5 pl-4">
                        {s.subServices.map((x) => (
                          <li key={x.href}>
                            <Link href={x.href} className="text-[15px] text-dim">
                              {x.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </details>
          </li>
          {nav
            .filter((item) => item.label !== "Services")
            .map((item) => (
              <li key={item.href} data-menu-item>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          <li data-menu-item>
            <a href={site.snowUrl} target="_blank" rel="noopener" className={link}>
              Snow &amp; Ice
            </a>
          </li>
        </ul>
        <div data-menu-item className="mt-10 flex flex-col gap-3">
          <Link href={site.consultationHref} className={buttonClass("primary", "w-full")}>
            Request a Consultation
          </Link>
          <a href={site.phone.href} className={buttonClass("ghost", "w-full")}>
            Call {site.phone.display}
          </a>
        </div>
      </div>
    </div>
  );
}
