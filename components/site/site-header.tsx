import Link from "next/link";
import { navFor, site } from "@/lib/content/site";
import { getProjects, getServices } from "@/lib/cms";
import { ButtonLink } from "@/components/kit/button";
import { MobileMenu } from "./mobile-menu";
import { Wordmark } from "./wordmark";
import { ServicesMenu } from "./services-menu";
import { HeaderShell } from "./header-shell";

export async function SiteHeader() {
  const [services, projects] = await Promise.all([getServices(), getProjects()]);
  const nav = navFor(projects.length > 0);
  return (
    <HeaderShell>
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center gap-8 px-4 md:px-8">
        <Link href="/" className="shrink-0 py-1.5" aria-label="Anchor Landscapes, home">
          <Wordmark priority />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-8">
            <li>
              <ServicesMenu services={services} />
            </li>
            {nav
              .filter((item) => item.label !== "Services")
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="draw inline-flex min-h-10 items-center text-[15px] text-fg transition-colors duration-150 hover:text-accent-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className="ml-auto hidden items-center gap-6 lg:ml-0 lg:flex">
          <a href={site.phone.href} className="inline-flex min-h-10 items-center text-[15px] tabular-nums text-fg transition-colors hover:text-accent-fg">
            {site.phone.display}
          </a>
          <ButtonLink href={site.consultationHref} className="h-10 px-5 text-sm" arrow={false}>
            Request a Consultation
          </ButtonLink>
        </div>

        <div className="ml-auto lg:hidden">
          <MobileMenu services={services} nav={nav} />
        </div>
      </div>
    </HeaderShell>
  );
}
