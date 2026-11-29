"use client";

import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;
const gtag = (): Gtag | undefined => (window as unknown as { gtag?: Gtag }).gtag;

const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const phoneLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL;

/**
 * Phone-click tracking for every tel: link on the site (one delegated
 * listener): a GA4 "phone_click" event, plus a Google Ads conversion when the
 * Ads ID and phone conversion label are configured.
 */
export function PhoneClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href^="tel:"]');
      if (!link) return;
      const g = gtag();
      if (!g) return;
      g("event", "phone_click", { link_url: link.getAttribute("href"), page_path: window.location.pathname });
      if (adsId && phoneLabel) g("event", "conversion", { send_to: `${adsId}/${phoneLabel}` });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

/** Lead conversion, fired once per real submission (the action passes ?ref=lead only after a save or email succeeded). */
export function LeadConversion({ real }: { real: boolean }) {
  useEffect(() => {
    if (!real) return;
    const key = "anchor-lead-converted";
    if (sessionStorage.getItem(key)) return;
    const g = gtag();
    if (!g) return;
    sessionStorage.setItem(key, "1");
    g("event", "generate_lead", { form_name: "consultation" });
    const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;
    if (adsId && label) g("event", "conversion", { send_to: `${adsId}/${label}` });
    // Drop the marker so a refresh or shared link doesn't count again.
    window.history.replaceState(null, "", window.location.pathname);
  }, [real]);
  return null;
}
