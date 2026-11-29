"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import type { ServiceCategory } from "@/lib/content/site";

/** Desktop "Services" mega-menu: the seven categories with their SEO sub-pages. */
export function ServicesMenu({ services }: { services: ServiceCategory[] }) {
  return (
    <NavigationMenu align="start">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Services</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="w-[min(960px,calc(100vw-4rem))] p-3">
              <ul className="grid grid-cols-3 gap-1">
                {services.map((s) => (
                  <li key={s.slug} className=" p-4 transition-colors duration-150 hover:bg-raised">
                    <NavigationMenuLink
                      render={<Link href={s.href} />}
                      className="group flex items-center justify-between gap-3 p-0 text-[15px] font-medium text-fg hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      {s.title}
                      <ArrowRight size={14} aria-hidden className="text-dim opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </NavigationMenuLink>
                    {s.subServices.length > 0 && (
                      <ul className="mt-2.5 flex flex-col gap-1.5">
                        {s.subServices.map((x) => (
                          <li key={x.href}>
                            <NavigationMenuLink
                              render={<Link href={x.href} />}
                              className="p-0 text-[13.5px] text-dim hover:bg-transparent hover:text-fg focus:bg-transparent"
                            >
                              {x.title}
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                <li className="flex items-end p-4">
                  <NavigationMenuLink
                    render={<Link href="/services" />}
                    className="group flex items-center gap-2 p-0 text-[15px] font-medium text-accent-fg hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    All services
                    <ArrowRight size={15} aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
                  </NavigationMenuLink>
                </li>
              </ul>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
