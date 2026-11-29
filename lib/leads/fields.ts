import { z } from "zod";

// Option lists shared by the form and the server. Budget brackets are
// placeholders until Kevin confirms them.
export const budgetOptions = ["Under $15,000", "$15,000 to $30,000", "$30,000 to $60,000", "$60,000 to $100,000", "Over $100,000", "Not sure yet"];
export const timelineOptions = ["As soon as possible", "In 1 to 3 months", "In 3 to 6 months", "Next season", "Just planning for now"];
export const sourceOptions = ["Google search", "Google ads", "Referral from a friend or neighbor", "Saw our work nearby", "Social media", "Other"];

/** Every service a visitor can pick: categories and their sub-pages. */
export const serviceOptionsFrom = (categories: { title: string; subServices: { title: string }[] }[]) =>
  categories.flatMap((c) => [c.title, ...c.subServices.map((s) => s.title)]);

const optional = z.string().trim().max(500).optional().transform((v) => (v ? v : undefined));

export const leadSchema = z.object({
  services: z.array(z.string().trim().max(120)).min(1, "Choose at least one service.").max(30),
  description: z.string().trim().min(10, "Tell us a little about the project.").max(4000),
  budget: z.enum(budgetOptions as [string, ...string[]], { error: "Choose a budget range." }),
  timeline: z.enum(timelineOptions as [string, ...string[]], { error: "Choose a timeline." }),
  address: z.string().trim().min(5, "Enter the project address.").max(200),
  town: z.string({ error: "Choose the town." }).trim().min(1, "Choose the town.").max(80),
  zip: z.string().trim().regex(/^\d{5}$/, "Enter a 5-digit ZIP code."),
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email: z.string().trim().max(254).pipe(z.email("Enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .max(40, "Enter a phone number with area code.")
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Enter a phone number with area code."),
  source: optional,
  // Only our own consultation uploads (Vercel Blob), never arbitrary links.
  photoUrls: z
    .array(
      z.url().refine((u) => {
        try {
          const url = new URL(u);
          return url.protocol === "https:" && url.hostname.endsWith(".public.blob.vercel-storage.com") && url.pathname.startsWith("/consultations/");
        } catch {
          return false;
        }
      }, "Invalid photo."),
    )
    .max(8)
    .default([]),
  landingPage: optional,
  utm: optional,
});

export type Lead = z.infer<typeof leadSchema>;

export type FieldErrors = Partial<Record<keyof Lead | "form", string>>;
