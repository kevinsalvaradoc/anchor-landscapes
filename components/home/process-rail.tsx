import { DrawLine, Fade } from "@/components/motion/reveal";

type Step = { title: string; body: string };

/** Compact process: five steps on one line, the build steps marked in green. */
export function ProcessRail({ steps }: { steps: Step[] }) {
  const buildFrom = steps.findIndex((s) => s.title === "Build");
  return (
    <Fade as="ol" group className="grid gap-8 md:grid-cols-5 md:gap-6">
      {steps.map((step, i) => {
        const built = buildFrom !== -1 && i >= buildFrom;
        return (
          <li key={step.title} className="flex flex-col gap-4">
            <DrawLine className={built ? "bg-accent" : "bg-fg/25"} delay={i * 0.12} />
            <span className={`text-sm tabular-nums ${built ? "text-accent-fg" : "text-dim"}`}>{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-xl font-medium tracking-tight text-fg">{step.title}</h3>
            <p className="max-w-[32ch] text-[15px] leading-relaxed text-dim">{step.body}</p>
          </li>
        );
      })}
    </Fade>
  );
}
