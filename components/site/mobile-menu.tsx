"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { CaretDown, List, X } from "@phosphor-icons/react";
import { nav, site, type ServiceCategory } from "@/lib/content/site";
import { buttonClass } from "@/components/kit/button";
import { EASE, MOTION_OK, gsap } from "@/components/motion/gsap";

const subscribe = () => () => {};

/**
 * Phone menu: a full-screen dialog rendered on <body> (outside the header,
 * whose transform and backdrop blur would otherwise trap a fixed panel).
 * While open, the rest of the page is inert; focus moves in and returns to
 * the toggle on close.
 */
export function MobileMenu({ services }: { services: ServiceCategory[] }) {
  const [open, setOpen] = useState(false);
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const background = Array.from(document.body.children).filter((el): el is HTMLElement => el instanceof HTMLElement && el !== panel.current);
    background.forEach((el) => el.setAttribute("inert", ""));
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(panel.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: "power2.out" });
      gsap.fromTo(panel.current!.querySelectorAll("[data-menu-item]"), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: EASE, stagger: 0.04, delay: 0.05 });
    });
    const returnTo = toggle.current;
    return () => {
      mm.revert();
      background.forEach((el) => el.removeAttribute("inert"));
      lenis?.start();
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      returnTo?.focus({ preventScroll: true });
    };
  }, [open]);

  const link = "flex min-h-14 items-center text-[28px] font-medium tracking-tight text-fg";

  return (
    <>
      <button
        ref={toggle}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        className="relative grid size-11 place-items-center text-fg transition-colors hover:bg-fg/10"
      >
        <List size={22} />
      </button>

      {isClient &&
        createPortal(
          <div
            id="mobile-menu"
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            hidden={!open}
            onClickCapture={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
            className="fixed inset-0 z-50 overflow-y-auto bg-canvas lg:hidden"
          >
            <div className="flex h-[72px] items-center justify-between px-4">
              <Image src="/brand/anchor-logo-light.png" alt="Anchor Landscapes" width={1065} height={325} sizes="160px" className="h-8 w-auto" />
              <button
                ref={closeBtn}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-11 place-items-center text-fg transition-colors hover:bg-fg/10"
              >
                <X size={22} />
              </button>
            </div>
            <nav aria-label="Mobile" className="px-4 pt-4 pb-16">
              <ul className="flex flex-col">
                <li data-menu-item>
                  <details className="group">
                    <summary className={`${link} cursor-pointer list-none justify-between [&::-webkit-details-marker]:hidden`}>
                      Services
                      <CaretDown size={20} aria-hidden className="text-dim transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <ul className="flex flex-col gap-4 pt-2 pb-6">
                      {services.map((s) => (
                        <li key={s.slug} className="flex flex-col gap-1">
                          <Link href={s.href} className="flex min-h-11 items-center text-lg font-medium text-fg">
                            {s.title}
                          </Link>
                          {s.subServices.length > 0 && (
                            <ul className="flex flex-col pl-4">
                              {s.subServices.map((x) => (
                                <li key={x.href}>
                                  <Link href={x.href} className="flex min-h-11 items-center text-[15px] text-dim">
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
                    Snow &amp; Ice<span className="sr-only"> (opens in a new tab)</span>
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
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
