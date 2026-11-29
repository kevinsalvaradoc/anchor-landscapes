import type { Metadata } from "next";
import "../globals.css";
import { satoshi } from "@/lib/fonts";
import { site } from "@/lib/content/site";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { MotionRoot } from "@/components/motion/motion-root";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Anchor Landscapes | Landscape Design & Build, Chicago North Shore",
  description:
    "Anchor Landscapes designs and builds complete outdoor spaces on Chicago's North Shore, from the first drawing to the final stone.",
};

/** Root layout for the public site. The Payload admin has its own in app/(payload). */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${satoshi.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Before first paint: enables the motion start states (globals.css). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 bg-fg px-4 py-3 text-canvas focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileActionBar />
        <MotionRoot />
      </body>
    </html>
  );
}
