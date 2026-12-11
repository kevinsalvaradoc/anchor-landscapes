import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/content/site";
import { getTowns } from "@/lib/cms";
import { businessSchema, isIndexable, jsonLd } from "@/lib/seo";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { MotionRoot } from "@/components/motion/motion-root";
import { PhoneClickTracking } from "@/components/analytics/tracking";

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const trackingOn = process.env.VERCEL_ENV === "production" && Boolean(gaId);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Anchor Landscapes | Landscape Design & Build, North Shore",
  description: "Anchor Landscapes designs and builds complete outdoor spaces on Chicago's North Shore, from the first drawing to the final stone.",
  applicationName: site.name,
  // Only the real production deployment is indexed; previews and local builds are not.
  ...(isIndexable ? {} : { robots: { index: false, follow: false } }),
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#0b121c",
  colorScheme: "dark",
};

// Before first paint: enable motion start states (globals.css). If the motion
// layer hasn't started within 4s (JS failed or blocked), drop them so no
// content stays hidden.
const bootScript =
  "document.documentElement.classList.add('js');setTimeout(function(){var d=document.documentElement;if(!d.classList.contains('motion-ready'))d.classList.remove('js')},4000)";

/** Root layout for the public site. The Payload admin has its own in app/(payload). */
export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const towns = await getTowns();
  return (
    <html lang="en" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(businessSchema(towns))} />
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
        {trackingOn && (
          <>
            <GoogleAnalytics gaId={gaId!} />
            {adsId && <AdsTag id={adsId} />}
            <PhoneClickTracking />
          </>
        )}
      </body>
    </html>
  );
}

/** Google Ads tag on the same gtag as GA4 (loaded by GoogleAnalytics). */
function AdsTag({ id }: { id: string }) {
  return <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('config',${JSON.stringify(id)});` }} />;
}
