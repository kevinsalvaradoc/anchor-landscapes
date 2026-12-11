import { Cormorant_Garamond, Manrope } from "next/font/google";

/*
  Client brief (5 Dec 2026): Cormorant Garamond headings, Manrope body.
  next/font downloads both at build time and serves them from the site
  (no request to Google from the visitor's browser). Both are SIL OFL.
*/

/** Display voice: headings and large statements. */
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

/** Text voice: body, navigation, buttons, forms. */
export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const fontVariables = `${cormorant.variable} ${manrope.variable}`;
