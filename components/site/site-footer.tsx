import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { navFor, site } from "@/lib/content/site";
import { getProjects, getServices } from "@/lib/cms";
import { Fade } from "@/components/motion/reveal";
import { Wordmark } from "./wordmark";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

/** Forest footer (client homepage reference, 7 Dec 2026): wordmark, Explore, Our expertise, Get in touch. */
export async function SiteFooter() {
  const [services, projects] = await Promise.all([getServices(), getProjects()]);
  const nav = navFor(projects.length > 0);
  const expertise = ["landscape-design-build", "outdoor-kitchens-living", "hardscaping"]
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s) => s !== undefined);
  const heading = "mb-4 text-xs font-semibold tracking-[0.14em] text-dim uppercase";
  const item = "group inline-flex min-h-11 items-center text-[15px] text-fg transition-colors duration-150 hover:text-accent-fg lg:min-h-0 lg:py-1.5";
  return (
    <footer className="theme-forest bg-surface pb-28 lg:pb-0">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-12 md:px-8">
        <Fade group className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Wordmark tone="light" className="h-12" />
            <p className="max-w-[28ch] text-[15px] leading-relaxed text-dim">Landscape design &amp; construction for Chicago&apos;s North Shore.</p>
          </div>
          <div>
            <h2 className={heading}>Explore</h2>
            <ul className="flex flex-col">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={item}>
                    <span className="draw">{n.label === "About" ? "About Us" : n.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>Our expertise</h2>
            <ul className="flex flex-col">
              {expertise.map((s) => (
                <li key={s.slug}>
                  <Link href={s.href} className={item}>
                    <span className="draw">{s.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className={item}>
                  <span className="draw">All Services</span>
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className={heading}>Get in touch</h2>
            <ul className="flex flex-col">
              <li>
                <Link href={site.consultationHref} className={item}>
                  <span className="draw">Request a Consultation</span>
                </Link>
              </li>
              <li>
                <a href={site.phone.href} className={`${item} tabular-nums`}>
                  <span className="draw">{site.phone.display}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={item}>
                  <span className="draw">{site.email}</span>
                </a>
              </li>
              <li>
                <a href={site.snowUrl} target="_blank" rel="noopener" className={`${item} gap-1`}>
                  <span className="draw">Commercial Snow &amp; Ice</span>
                  <CaretRight size={13} aria-hidden />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </Fade>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-1 px-4 py-5 text-[13px] text-dim md:flex-row md:items-center md:justify-between md:px-8">
          <span>
            &copy; <CopyrightYear /> Anchor Landscapes
          </span>
          <Link href="/privacy-policy" className="inline-flex min-h-11 items-center hover:text-fg md:min-h-6">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
