import Link from "next/link";
import { Phone } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/lib/content/site";

/** Floating bar on phones: the two actions every page leads to. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex gap-2 border border-line bg-surface/90 p-1.5 shadow-[0_16px_40px_-12px_oklch(0.1_0.02_255/0.8)] backdrop-blur-xl lg:hidden">
      <a href={site.phone.href} aria-label={`Call ${site.phone.display}`} className="grid size-11 shrink-0 place-items-center bg-raised text-fg">
        <Phone size={18} aria-hidden />
      </a>
      <Link href={site.consultationHref} className="flex h-11 flex-1 items-center justify-center bg-accent text-[15px] font-medium text-on-accent active:scale-[0.98]">
        Request a Consultation
      </Link>
    </div>
  );
}
