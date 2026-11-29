"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react";
import type { SitePhoto } from "@/lib/content/site";

/** Project gallery with a keyboard-friendly lightbox built on the native <dialog>. */
export function Gallery({ photos }: { photos: SitePhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (d: number) => setIndex((i) => (i + d + photos.length) % photos.length);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos.length]);

  if (photos.length === 0) return null;
  const current = photos[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {photos.map((p, i) => (
          <li key={p.src} className={i === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-[4/3] size-full overflow-hidden bg-surface"
              aria-label={`Open photo: ${p.alt}`}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Project photos"
        className="m-auto size-full max-h-none max-w-none bg-canvas/95 p-0 text-fg backdrop:bg-canvas/80 open:flex open:flex-col"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className="flex items-center justify-between px-4 py-3 md:px-8">
          <span className="text-sm text-fg/70">
            {index + 1} / {photos.length}
          </span>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="grid size-11 place-items-center">
            <X size={24} />
          </button>
        </div>
        <div className="relative flex-1">
          <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="grid size-11 place-items-center border border-fg/25">
            <CaretLeft size={20} />
          </button>
          <p className="text-center text-sm text-fg/80">{current.alt}</p>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className="grid size-11 place-items-center border border-fg/25">
            <CaretRight size={20} />
          </button>
        </div>
      </dialog>
    </>
  );
}
