"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Script from "next/script";
import { upload } from "@vercel/blob/client";
import { ArrowLeft, ArrowRight, CircleNotch, ImageSquare, X } from "@phosphor-icons/react";
import { submitConsultation, type ConsultationState } from "@/app/(site)/request-consultation/actions";
import { budgetOptions, sourceOptions, timelineOptions, type FieldErrors } from "@/lib/leads/fields";
import type { ServiceCategory } from "@/lib/content/site";
import { EASE, MOTION_OK, gsap, useGSAP } from "@/components/motion/gsap";

const steps = ["Project", "Budget and timing", "Property and contact"] as const;
const stepOf: Record<string, number> = {
  services: 0, description: 0, photoUrls: 0,
  budget: 1, timeline: 1,
  address: 2, town: 2, zip: 2, name: 2, email: 2, phone: 2, source: 2,
};
const MAX_PHOTOS = 8;
const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Photo = { id: string; name: string; preview: string; url?: string; failed?: boolean };

const inputClass =
  "h-12 w-full border border-input bg-surface px-4 text-base text-fg transition-colors duration-150 placeholder:text-dim/70 hover:border-fg/60 focus:border-fg focus:outline-2 focus:outline-offset-0 focus:outline-accent aria-invalid:border-destructive";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-destructive">
      {message}
    </p>
  );
}

export function ConsultationForm({ services, towns }: { services: ServiceCategory[]; towns: string[] }) {
  const townOptions = [...towns, "Other"];
  const [step, setStep] = useState(0);
  const [state, action, pending] = useActionState<ConsultationState, FormData>(async (prev, formData) => {
    const result = await submitConsultation(prev, formData);
    const keys = Object.keys(result?.errors ?? {});
    // Show the first step that has a server-side error.
    if (keys.length > 0) setStep(Math.min(...keys.map((k) => stepOf[k] ?? 2)));
    return result;
  }, null);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [uploadNote, setUploadNote] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const lastStep = useRef(0);

  // Sections rise in on load.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(formRef.current!.querySelectorAll("fieldset"), { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1, ease: EASE, stagger: 0.12, delay: 0.3 });
      });
      return () => mm.revert();
    },
    { scope: formRef },
  );

  // Phones: the next step slides in from the direction you are moving.
  useGSAP(
    () => {
      const dir = step > lastStep.current ? 1 : -1;
      if (step === lastStep.current) return;
      lastStep.current = step;
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        const current = formRef.current!.querySelector(`fieldset[data-step="${step}"]`);
        gsap.fromTo(current, { x: 48 * dir, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.7, ease: EASE, clearProps: "transform" });
        const lenis = (window as unknown as { __lenis?: { scrollTo(t: HTMLElement, o: { offset: number }): void } }).__lenis;
        if (lenis) lenis.scrollTo(formRef.current!, { offset: -110 });
        else formRef.current!.scrollIntoView({ block: "start" });
      });
      return () => mm.revert();
    },
    { dependencies: [step], scope: formRef },
  );
  const meta = useRef({ startedAt: "", landingPage: "", utm: "" });

  const errors: FieldErrors = { ...clientErrors, ...(state?.errors ?? {}) };
  const uploading = photos.some((p) => !p.url && !p.failed);

  useEffect(() => {
    meta.current = {
      startedAt: String(Date.now()),
      landingPage: document.referrer || window.location.pathname,
      utm: window.location.search.slice(1),
    };
    const form = formRef.current;
    if (form) {
      (form.elements.namedItem("startedAt") as HTMLInputElement).value = meta.current.startedAt;
      (form.elements.namedItem("landingPage") as HTMLInputElement).value = meta.current.landingPage;
      (form.elements.namedItem("utm") as HTMLInputElement).value = meta.current.utm;
    }
  }, []);

  // After a server response with errors, move focus to the first invalid field.
  useEffect(() => {
    if (!state?.errors) return;
    formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  function validateStep(i: number) {
    const form = formRef.current;
    if (!form) return false;
    const fieldset = form.querySelector<HTMLFieldSetElement>(`fieldset[data-step="${i}"]`);
    const next: FieldErrors = {};
    if (i === 0 && form.querySelectorAll('input[name="services"]:checked').length === 0) {
      next.services = "Choose at least one service.";
    }
    const invalid = Array.from(fieldset?.querySelectorAll<HTMLInputElement>("input, select, textarea") ?? []).find(
      (el) => el.name !== "services" && !el.checkValidity(),
    );
    setClientErrors(next);
    if (invalid) {
      invalid.reportValidity();
      return false;
    }
    return Object.keys(next).length === 0;
  }

  async function addPhotos(files: FileList | null) {
    if (!files) return;
    setUploadNote(null);
    const room = MAX_PHOTOS - photos.length;
    const picked = Array.from(files).slice(0, room);
    if (files.length > room) setUploadNote(`Up to ${MAX_PHOTOS} photos. The first ${room} were added.`);
    const added: Photo[] = picked.map((f) => ({ id: crypto.randomUUID(), name: f.name, preview: URL.createObjectURL(f) }));
    setPhotos((p) => [...p, ...added]);

    await Promise.all(
      picked.map(async (file, i) => {
        const id = added[i].id;
        try {
          const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
          const blob = await upload(`consultations/${safe}`, file, { access: "public", handleUploadUrl: "/api/upload" });
          setPhotos((p) => p.map((x) => (x.id === id ? { ...x, url: blob.url } : x)));
        } catch {
          setPhotos((p) => p.map((x) => (x.id === id ? { ...x, failed: true } : x)));
          setUploadNote("Some photos could not be uploaded. You can send the request without them and email photos later.");
        }
      }),
    );
  }

  return (
    <form
      ref={formRef}
      action={action}
      noValidate
      onSubmit={(e) => {
        for (const i of [0, 1, 2]) {
          if (!validateStep(i)) {
            e.preventDefault();
            setStep(i);
            return;
          }
        }
      }}
      className="flex flex-col gap-10"
    >
      {/* Progress, phones only */}
      <div className="flex flex-col gap-3 lg:hidden" aria-hidden>
        <div className="flex justify-between text-[13px] text-dim">
          <span className="text-sm">Step {step + 1} of {steps.length}</span>
          <span>{steps[step]}</span>
        </div>
        <div className="h-0.5 bg-line">
          <div className="h-full bg-accent transition-[width] duration-300 ease-out" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
        </div>
      </div>

      {errors.form && (
        <p role="alert" className=" border border-destructive px-4 py-3 text-base text-destructive">
          {errors.form}
        </p>
      )}

      {/* Step 1: project */}
      <fieldset data-fade="" data-step="0" className={`flex flex-col gap-8 ${step === 0 ? "" : "max-lg:hidden"}`}>
        <legend className="mb-6 flex w-full items-baseline justify-between border-b border-line pb-3">
          <span className="text-2xl font-medium tracking-tight text-fg">The project</span>
          <span className="hidden text-sm text-dim lg:inline">1 of 3</span>
        </legend>

        <div className="flex flex-col gap-4" role="group" aria-labelledby="services-label" aria-describedby={errors.services ? "services-error" : undefined}>
          <p id="services-label" className="text-base font-medium text-fg">
            What would you like built? <span className="font-normal text-dim">Choose all that apply.</span>
          </p>
          <div className="flex flex-col gap-5">
            {services.map((c) => (
              <div key={c.slug} className="flex flex-col gap-2">
                <p className="text-sm text-dim">{c.title}</p>
                <div className="flex flex-wrap gap-2">
                  {[c.title, ...c.subServices.map((s) => s.title)].map((label, i) => (
                    <label key={label} className="cursor-pointer">
                      <input type="checkbox" name="services" value={label} className="peer sr-only" />
                      <span className="inline-flex min-h-11 items-center border border-line px-4 text-[15px] text-fg transition-[color,background-color,border-color,transform] duration-200 select-none active:scale-[0.97] peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-fg/50">
                        {i === 0 && c.subServices.length > 0 ? `${label} (general)` : label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <FieldError id="services-error" message={errors.services} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="description" className="text-base font-medium text-fg">
            Tell us about the project
          </label>
          <p id="description-help" className="text-sm text-dim">
            What you want to change, how you want to use the space, anything you already know you like.
          </p>
          <textarea
            id="description"
            name="description"
            required
            minLength={10}
            rows={5}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={`description-help${errors.description ? " description-error" : ""}`}
            className={`${inputClass} h-auto py-3 leading-relaxed`}
          />
          <FieldError id="description-error" message={errors.description} />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-base font-medium text-fg">
            Photos <span className="font-normal text-dim">(optional)</span>
          </p>
          <p className="text-sm text-dim">The property as it is now, or ideas you like. Up to {MAX_PHOTOS} images.</p>
          <label className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-fg/40 px-4 py-5 text-center text-[15px] text-fg transition-colors duration-150 hover:border-fg hover:bg-surface has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-accent">
            <ImageSquare size={24} aria-hidden />
            <span>Add photos</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              disabled={photos.length >= MAX_PHOTOS}
              onChange={(e) => {
                addPhotos(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
          {photos.length > 0 && (
            <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {photos.map((p) => (
                <li key={p.id} className="relative aspect-square overflow-hidden bg-surface">
                  <Image src={p.preview} alt={p.name} fill unoptimized sizes="120px" className={`object-cover ${p.url ? "" : "opacity-50"}`} />
                  {!p.url && !p.failed && (
                    <CircleNotch size={20} className="absolute inset-0 m-auto animate-spin text-fg" aria-label="Uploading" />
                  )}
                  {p.failed && <span className="absolute inset-x-0 bottom-0 bg-destructive px-1 py-0.5 text-[11px] text-white">Failed</span>}
                  {p.url && <input type="hidden" name="photoUrls" value={p.url} />}
                  <button
                    type="button"
                    onClick={() => setPhotos((all) => all.filter((x) => x.id !== p.id))}
                    aria-label={`Remove ${p.name}`}
                    className="absolute top-1 right-1 grid size-7 place-items-center bg-canvas/80 text-fg"
                  >
                    <X size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {uploadNote && <p className="text-sm text-dim">{uploadNote}</p>}
        </div>
      </fieldset>

      {/* Step 2: budget and timing */}
      <fieldset data-fade="" data-step="1" className={`flex flex-col gap-8 ${step === 1 ? "" : "max-lg:hidden"}`}>
        <legend className="mb-6 flex w-full items-baseline justify-between border-b border-line pb-3">
          <span className="text-2xl font-medium tracking-tight text-fg">Budget and timing</span>
          <span className="hidden text-sm text-dim lg:inline">2 of 3</span>
        </legend>
        {(
          [
            { name: "budget", label: "Estimated budget", help: "A range helps us plan the right design. It is not a commitment.", options: budgetOptions },
            { name: "timeline", label: "When would you like it built?", help: undefined, options: timelineOptions },
          ] as const
        ).map((g) => (
          <div key={g.name} className="flex flex-col gap-3" role="radiogroup" aria-labelledby={`${g.name}-label`} aria-describedby={errors[g.name] ? `${g.name}-error` : undefined}>
            <p id={`${g.name}-label`} className="text-base font-medium text-fg">{g.label}</p>
            {g.help && <p className="-mt-1 text-sm text-dim">{g.help}</p>}
            <div className="grid gap-2 sm:grid-cols-2">
              {g.options.map((o) => (
                <label key={o} className="cursor-pointer">
                  <input type="radio" name={g.name} value={o} required className="peer sr-only" />
                  <span className="flex min-h-12 items-center border border-line px-4 text-[15px] text-fg transition-[color,background-color,border-color,transform] duration-200 select-none active:scale-[0.97] peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-fg/50">
                    {o}
                  </span>
                </label>
              ))}
            </div>
            <FieldError id={`${g.name}-error`} message={errors[g.name]} />
          </div>
        ))}
      </fieldset>

      {/* Step 3: property and contact */}
      <fieldset data-fade="" data-step="2" className={`flex flex-col gap-6 ${step === 2 ? "" : "max-lg:hidden"}`}>
        <legend className="mb-6 flex w-full items-baseline justify-between border-b border-line pb-3">
          <span className="text-2xl font-medium tracking-tight text-fg">Property and contact</span>
          <span className="hidden text-sm text-dim lg:inline">3 of 3</span>
        </legend>

        <div className="flex flex-col gap-2">
          <label htmlFor="address" className="text-base font-medium text-fg">Project address</label>
          <input id="address" name="address" required minLength={5} autoComplete="street-address" aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? "address-error" : undefined} className={inputClass} />
          <FieldError id="address-error" message={errors.address} />
        </div>

        <div className="grid gap-6 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-2">
            <label htmlFor="town" className="text-base font-medium text-fg">Town</label>
            <select id="town" name="town" required defaultValue="" aria-invalid={Boolean(errors.town)} aria-describedby={errors.town ? "town-error" : undefined} className={inputClass}>
              <option value="" disabled>Choose a town</option>
              {townOptions.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <FieldError id="town-error" message={errors.town} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="zip" className="text-base font-medium text-fg">ZIP code</label>
            <input id="zip" name="zip" required inputMode="numeric" pattern="\d{5}" maxLength={5} autoComplete="postal-code" aria-invalid={Boolean(errors.zip)} aria-describedby={errors.zip ? "zip-error" : undefined} className={inputClass} />
            <FieldError id="zip-error" message={errors.zip} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-base font-medium text-fg">Your name</label>
          <input id="name" name="name" required minLength={2} autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={inputClass} />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-base font-medium text-fg">Phone</label>
            <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} className={inputClass} />
            <FieldError id="phone-error" message={errors.phone} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-base font-medium text-fg">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={inputClass} />
            <FieldError id="email-error" message={errors.email} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="source" className="text-base font-medium text-fg">
            How did you hear about us? <span className="font-normal text-dim">(optional)</span>
          </label>
          <select id="source" name="source" defaultValue="" className={inputClass}>
            <option value="">Choose one</option>
            {sourceOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {turnstileKey && (
          <>
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
            <div className="cf-turnstile" data-sitekey={turnstileKey} data-theme="light" />
          </>
        )}
      </fieldset>

      {/* Spam honeypot and tracking context */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="startedAt" />
      <input type="hidden" name="landingPage" />
      <input type="hidden" name="utm" />

      {/* Step controls on phones; one submit on desktop */}
      <div className="flex items-center gap-3 border-t border-line pt-6">
        {step > 0 && (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="inline-flex h-13 items-center gap-2 px-2 text-base font-medium text-fg lg:hidden">
            <ArrowLeft size={18} aria-hidden />
            Back
          </button>
        )}
        {step < steps.length - 1 && (
          <button
            type="button"
            onClick={() => validateStep(step) && setStep((s) => s + 1)}
            className="ml-auto inline-flex h-13 items-center gap-3 bg-accent px-6 text-base font-medium text-on-accent transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] lg:hidden"
          >
            Next
            <ArrowRight size={18} aria-hidden />
          </button>
        )}
        <button
          type="submit"
          disabled={pending || uploading}
          className={`ml-auto h-13 items-center gap-3 whitespace-nowrap bg-accent px-7 text-base font-medium text-on-accent transition-[background-color,transform,opacity] duration-150 ease-out hover:bg-accent-fg active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 ${step === steps.length - 1 ? "inline-flex" : "hidden lg:inline-flex"}`}
        >
          {pending ? (
            <>
              <CircleNotch size={18} className="animate-spin" aria-hidden />
              Sending
            </>
          ) : uploading ? (
            "Uploading photos"
          ) : (
            <>
              Send request
              <ArrowRight size={18} aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
