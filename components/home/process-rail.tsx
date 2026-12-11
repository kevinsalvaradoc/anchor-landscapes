import { Fade } from "@/components/motion/reveal";

type Step = { title: string; body: string };

/**
 * The five-step process (client homepage reference, 7 Dec 2026): numbered
 * circles joined by a line, serif step names and one short line each.
 * Stacks into a vertical timeline on phones.
 */
export function ProcessRail({ steps }: { steps: Step[] }) {
  return (
    <Fade as="ol" group className="relative grid gap-8 md:grid-cols-5 md:gap-6">
      {/* Connecting line behind the circles (desktop) */}
      <li aria-hidden className="pointer-events-none absolute top-6 right-[10%] left-[10%] hidden h-px bg-line md:block" />
      {steps.map((step, i) => (
        <li key={step.title} className="relative grid grid-cols-[3rem_1fr] items-start gap-x-5 md:flex md:flex-col md:items-center md:text-center">
          <span className="relative grid size-12 place-items-center rounded-full border border-heading/60 bg-canvas font-heading text-lg font-medium tabular-nums lining-nums text-heading">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-1.5 md:mt-5">
            <h3 className="font-heading text-[1.65rem] leading-tight font-medium text-heading">{step.title}</h3>
            <p className="max-w-[24ch] text-[15px] leading-relaxed text-dim md:mx-auto">{step.body}</p>
          </div>
        </li>
      ))}
    </Fade>
  );
}
