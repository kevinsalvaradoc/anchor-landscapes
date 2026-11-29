import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/content/site";
import { getServices, getTowns } from "@/lib/cms";
import { Fade, WordmarkRise } from "@/components/motion/reveal";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export async function SiteFooter() {
  const [services, towns] = await Promise.all([getServices(), getTowns()]);
  const heading = "mb-5 text-sm font-medium text-dim";
  const item = "draw inline-block py-1.5 text-[15px] text-fg/85 transition-colors duration-150 hover:text-fg";
  return (
    <footer className="border-t border-line bg-surface pb-28 lg:pb-0">
      <div className="mx-auto max-w-[1440px] px-4 pt-20 md:px-8">
        <Fade group className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-6">
            <Image src="/brand/anchor-logo-light.png" alt="Anchor Landscapes" width={1065} height={325} sizes="180px" className="h-10 w-auto self-start" />
            <p className="max-w-[30ch] text-[15px] leading-relaxed text-dim">
              Landscape design and build on Chicago&apos;s North Shore. One team, from the first drawing to the final stone.
            </p>
            <div className="flex flex-col gap-1.5 text-[15px]">
              <a href={site.phone.href} className="tabular-nums text-fg hover:text-accent-fg">{site.phone.display}</a>
              <a href={`mailto:${site.email}`} className="text-fg hover:text-accent-fg">{site.email}</a>
            </div>
          </div>
          <div>
            <h2 className={heading}>Services</h2>
            <ul className="flex flex-col gap-0.5">
              {services.map((s) => (
                <li key={s.slug}><Link href={s.href} className={item}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>Service areas</h2>
            <ul className="flex flex-col gap-0.5">
              {towns.map((t) => (
                <li key={t.slug}><Link href={`/service-areas/${t.slug}`} className={item}>{t.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>Company</h2>
            <ul className="flex flex-col gap-0.5">
              {nav.filter((n) => n.label !== "Services" && n.label !== "Service Areas").map((n) => (
                <li key={n.href}><Link href={n.href} className={item}>{n.label}</Link></li>
              ))}
              <li><Link href={site.consultationHref} className={item}>Request a Consultation</Link></li>
              <li><a href={site.snowUrl} target="_blank" rel="noopener" className={item}>Snow &amp; Ice<span className="sr-only"> (opens in a new tab)</span></a></li>
            </ul>
          </div>
        </Fade>

        <WordmarkRise className="mt-20 select-none whitespace-nowrap text-[clamp(2.5rem,10.4vw,10.5rem)] font-medium leading-[0.95] tracking-[-0.055em] text-fg/[0.07]">
          Anchor Landscapes
        </WordmarkRise>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-6 text-[13px] text-dim md:flex-row md:justify-between md:px-8">
          <span>&copy; <CopyrightYear /> Anchor Landscapes</span>
          <Link href="/privacy-policy" className="hover:text-fg">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
