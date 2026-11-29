"use client";

import { useCallback, useRef } from "react";
import Image from "next/image";
import { ArrowsHorizontal } from "@phosphor-icons/react";
import type { SitePhoto } from "@/lib/content/site";

type Props = {
  before: SitePhoto;
  after: SitePhoto;
  /** Shown under the frame, e.g. the project name. */
  caption?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Before and after as two frames of the same place, same crop.
 * The pointer drags the seam 1:1 (transforms written straight to the elements,
 * no React re-render per frame); a native range input underneath gives
 * keyboard and screen-reader users the same control.
 */
export function BeforeAfter({ before, after, caption, sizes = "100vw", priority }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const afterMask = useRef<HTMLDivElement>(null);
  const afterInner = useRef<HTMLDivElement>(null);
  const seam = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);

  const setPosition = useCallback((pct: number) => {
    const p = Math.min(100, Math.max(0, pct));
    // Composite-only: the mask slides, its image counter-slides, the seam translates.
    if (afterMask.current) afterMask.current.style.transform = `translate3d(${p}%, 0, 0)`;
    if (afterInner.current) afterInner.current.style.transform = `translate3d(${-p}%, 0, 0)`;
    if (seam.current) seam.current.style.transform = `translate3d(${p}%, 0, 0)`;
    if (range.current) {
      if (Number(range.current.value) !== Math.round(p)) range.current.value = String(Math.round(p));
      range.current.setAttribute("aria-valuetext", `${Math.round(p)}% before, ${100 - Math.round(p)}% after`);
    }
  }, []);

  const fromPointer = (clientX: number) => {
    const rect = frame.current?.getBoundingClientRect();
    if (rect) setPosition(((clientX - rect.left) / rect.width) * 100);
  };

  return (
    <figure className="flex flex-col">
      <div
        ref={frame}
        className="relative aspect-[3/2] cursor-ew-resize touch-pan-y select-none overflow-hidden bg-surface"
        onPointerDown={(e) => {
          if (!e.isPrimary) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e.clientX);
        }}
      >
        <Image src={before.src} alt={before.alt} fill sizes={sizes} preload={priority} className="object-cover" draggable={false} />
        <div ref={afterMask} className="absolute inset-0 overflow-hidden" style={{ transform: "translate3d(50%, 0, 0)" }}>
          <div ref={afterInner} className="absolute inset-0" style={{ transform: "translate3d(-50%, 0, 0)" }}>
            <Image src={after.src} alt={after.alt} fill sizes={sizes} preload={priority} className="object-cover" draggable={false} />
          </div>
        </div>

        <div ref={seam} aria-hidden className="pointer-events-none absolute inset-0" style={{ transform: "translate3d(50%, 0, 0)" }}>
          <span className="absolute inset-y-0 left-0 w-px -translate-x-1/2 bg-canvas" />
          <span className="absolute top-1/2 left-0 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center border border-line bg-canvas text-fg">
            <ArrowsHorizontal size={20} />
          </span>
        </div>

        <input
          ref={range}
          type="range"
          min={0}
          max={100}
          defaultValue={50}
          aria-label={caption ? `Compare before and after: ${caption}` : "Compare before and after"}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="peer pointer-events-none absolute inset-0 size-full opacity-0"
        />
        <span aria-hidden className="pointer-events-none absolute inset-0 hidden border-2 border-accent-fg peer-focus-visible:block" />
      </div>

      <figcaption className="grid grid-cols-[auto_1fr_auto] items-baseline gap-4 border-b border-line py-3">
        <span className="text-sm text-dim">Before</span>
        <span className="truncate text-center text-sm text-fg">{caption}</span>
        <span className="text-sm text-accent-fg">After</span>
      </figcaption>
    </figure>
  );
}
