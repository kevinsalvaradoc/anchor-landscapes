import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { NotFoundContent } from "@/components/site/not-found-content";

export const metadata: Metadata = { title: "Page not found | Anchor Landscapes" };

/** 404 for URLs outside every route group (two root layouts: site and admin). */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body className="min-h-dvh">
        <SiteHeader />
        <main id="main">
          <NotFoundContent />
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
