import Image from "next/image";
import type { SitePhoto } from "@/lib/content/site";
import { ImageReveal } from "@/components/motion/media";
import { Fade } from "@/components/motion/reveal";

type Step = { title: string; body: string; receive: string };

/** The process as a stacked list: phones and tablets, and desktop with reduced motion. */
export function ProcessList({ steps, photos }: { steps: Step[]; photos: SitePhoto[] }) {
  return (
    <section aria-label="Process in detail" className="process-list mx-auto max-w-[1440px] px-4 py-24 md:px-8">
      <ol className="flex flex-col gap-24">
        {steps.map((s, i) => {
          const built = i >= 3;
          const photo = photos[i % photos.length];
          return (
            <li key={s.title} className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
              <ImageReveal className="aspect-[4/3]">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </ImageReveal>
              <Fade group className="flex flex-col gap-5">
                <span className={`text-sm ${built ? "text-accent-fg" : "text-dim"}`}>
                  {built ? "Build" : "Design"} / Stage {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-[clamp(2rem,6vw,3rem)] leading-[1.02] font-medium tracking-[-0.035em] text-fg">{s.title}</h2>
                <p className="text-lg leading-relaxed text-dim">{s.body}</p>
                <div className="border-t border-line pt-4">
                  <p className="mb-1.5 text-sm text-dim">What you receive</p>
                  <p className="text-base text-fg">{s.receive}</p>
                </div>
              </Fade>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
