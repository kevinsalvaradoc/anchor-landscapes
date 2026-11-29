import localFont from "next/font/local";

/** Satoshi (Indian Type Foundry, Fontshare, ITF Free Font License; see app/fonts). */
export const satoshi = localFont({
  src: [
    { path: "../app/fonts/Satoshi-Variable.woff2", weight: "300 900", style: "normal" },
    { path: "../app/fonts/Satoshi-VariableItalic.woff2", weight: "300 900", style: "italic" },
  ],
  variable: "--font-satoshi",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
