"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "@phosphor-icons/react";
import { site } from "@/lib/content/site";

/**
 * Floating bar on phones with the two actions every page leads to. It slides
 * in once the visitor scrolls past most of the first screen, so it never sits
 * under the hero's own consultation button. Hidden on the consultation pages.
 * An IntersectionObserver on a marker over the top of the page decides it, so
 * it works with native, smooth and reduced-motion scrolling alike.
 */
export function MobileActionBar() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  const marker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marker.current) return;
    const io = new IntersectionObserver(([e]) => setShown(!e.isIntersecting));
    io.observe(marker.current);
    return () => io.disconnect();
  }, [pathname]);

  if (pathname.startsWith(site.consultationHref)) return null;
  return (
    <>
    <div ref={marker} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60svh]" />
    <nav
      aria-label="Quick actions"
      inert={!shown}
      data-shown={shown}
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex translate-y-[calc(100%+1.5rem)] gap-2 border border-line bg-raised/95 p-1.5 shadow-[0_12px_32px_-12px_rgb(35_61_50/0.35)] backdrop-blur-md transition-transform duration-300 ease-[var(--ease-out-strong)] data-[shown=true]:translate-y-0 motion-reduce:transition-none lg:hidden"
    >
      <a href={site.phone.href} aria-label={`Call ${site.phone.display}`} className="grid size-11 shrink-0 place-items-center border border-line bg-canvas text-fg">
        <Phone size={18} aria-hidden />
      </a>
      <Link href={site.consultationHref} className="flex h-11 flex-1 items-center justify-center bg-accent text-[15px] font-medium text-on-accent active:scale-[0.98]">
        Request a Consultation
      </Link>
    </nav>
    </>
  );
}
