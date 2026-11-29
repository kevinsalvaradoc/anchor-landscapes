"use client";

import Link from "next/link";
import { useEffect } from "react";
import { site } from "@/lib/content/site";

/** Something failed while rendering a page: keep the visitor on the site with a way forward. */
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="mx-auto flex min-h-[80dvh] max-w-[1100px] flex-col justify-center gap-8 px-4 pt-32 pb-24 md:px-8">
      <h1 className="display max-w-[18ch] text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.03] text-fg">Something went wrong on our side.</h1>
      <p className="max-w-[52ch] text-lg leading-relaxed text-dim">
        Please try again. If you were sending a consultation request, call us at {site.phone.display} so nothing is lost.
      </p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="inline-flex h-12 items-center bg-accent px-6 text-[15px] font-medium text-on-accent hover:bg-accent-fg">
          Try again
        </button>
        <a href={site.phone.href} className="inline-flex h-12 items-center border border-fg/25 px-6 text-[15px] font-medium text-fg hover:border-fg/70">
          Call {site.phone.display}
        </a>
        <Link href="/" className="inline-flex h-12 items-center px-2 text-[15px] font-medium text-fg underline underline-offset-4">
          Home
        </Link>
      </div>
    </section>
  );
}
