import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/page/cta-band";
import { ProjectIndex } from "@/components/projects/project-index";
import { site } from "@/lib/content/site";
import { getProjects, getServices } from "@/lib/cms";

export const metadata: Metadata = {
  title: `Projects: Landscape Design & Build | ${site.name}`,
  description: "Finished outdoor spaces by Anchor Landscapes across Chicago's North Shore, with the plan, the build and the result.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const [projects, services] = await Promise.all([getProjects(), getServices()]);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Projects", href: "/projects" }]}
        title="From the drawing to the finished yard."
        summary="Each project shows where it started, what was built and how it turned out."
        showActions={false}
      />
      <section aria-label="Projects" className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 md:py-28">
        {projects.length > 0 ? (
          <ProjectIndex projects={projects} categories={services} />
        ) : (
          <div className="grid gap-8 bg-surface p-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:p-14">
            <div className="flex flex-col gap-4">
              <h2 className="display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] text-fg">Case studies are on the drawing board.</h2>
              <p className="max-w-[52ch] text-lg leading-relaxed text-dim">
                Finished projects are being added. Each one will show the plan, the build and the result.
              </p>
            </div>
            <div className="flex flex-col justify-end gap-3">
              <Link href="/services" className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">
                See what we build
              </Link>
              <Link href="/process" className="text-base font-medium text-fg underline underline-offset-4 hover:text-accent-fg">
                How a project runs
              </Link>
            </div>
          </div>
        )}
      </section>
      <CtaBand />
    </>
  );
}
