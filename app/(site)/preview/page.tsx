import type { Metadata } from "next";
import { BeforeAfter } from "@/components/projects/before-after";
import { hero } from "@/lib/content/site";

// Internal component preview for review. Not linked, not indexed, removed before launch.
export const metadata: Metadata = { title: "Component preview", robots: { index: false, follow: false } };

export default function PreviewPage() {
  return (
    <>
      <div className="mx-auto flex max-w-[1100px] flex-col gap-6 px-4 pt-32 pb-24 md:px-8">
        <p className="text-sm text-dim">
          Internal preview. Sample images (the hero drawing and photo), not an Anchor project.
        </p>
        <BeforeAfter before={hero.plan} after={hero.built} caption="Slider demo: drawing and finished photo" sizes="1100px" />
      </div>
    </>
  );
}
