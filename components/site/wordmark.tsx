import Image from "next/image";
import logo from "@/public/brand/anchor-logo-horizontal.png";
import logoLight from "@/public/brand/anchor-logo-horizontal-light.png";

/**
 * Anchor Landscapes logo (client's files, 10 Dec 2026), horizontal version.
 * "light" is for forest panels: the charcoal letters turn ivory, the greens stay.
 */
export function Wordmark({ className = "", tone = "dark", priority = false }: { className?: string; tone?: "dark" | "light"; priority?: boolean }) {
  return (
    <Image
      src={tone === "light" ? logoLight : logo}
      alt="Anchor Landscapes"
      priority={priority}
      sizes="220px"
      className={`h-11 w-auto self-start object-contain object-left ${className}`}
    />
  );
}
