import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/content/site";
import { getServices } from "@/lib/cms";
import { ButtonLink } from "@/components/kit/button";
import { MobileMenu } from "./mobile-menu";
import { ServicesMenu } from "./services-menu";
import { HeaderShell } from "./header-shell";

export async function SiteHeader() {
  const services = await getServices();
  return (
    <HeaderShell>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-8 px-4 md:px-8">
        <Link href="/" data-intro className="shrink-0" aria-label="Anchor Landscapes, home">
          <Image src="/brand/anchor-logo-light.png" alt="Anchor Landscapes" width={1065} height={325} loading="eager" sizes="160px" className="h-8 w-auto md:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-8">
            <li data-intro>
              <ServicesMenu services={services} />
            </li>
            {nav
              .filter((item) => item.label !== "Services")
              .map((item) => (
                <li key={item.href} data-intro>
                  <Link href={item.href} className="draw text-[15px] text-fg/85 transition-colors duration-150 hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
            <li data-intro>
              <a href={site.snowUrl} target="_blank" rel="noopener" className="draw text-[15px] text-fg/85 transition-colors duration-150 hover:text-fg">
                Snow &amp; Ice<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>

        <div data-intro className="ml-auto hidden items-center gap-6 lg:ml-0 lg:flex">
          <a href={site.phone.href} className="text-[15px] tabular-nums text-fg/85 transition-colors hover:text-fg">
            {site.phone.display}
          </a>
          <ButtonLink href={site.consultationHref} className="h-10 px-5 text-sm" arrow={false}>
            Request a Consultation
          </ButtonLink>
        </div>

        <div data-intro className="ml-auto lg:hidden">
          <MobileMenu services={services} />
        </div>
      </div>
    </HeaderShell>
  );
}
