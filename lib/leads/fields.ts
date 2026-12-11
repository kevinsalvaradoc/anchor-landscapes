import { z } from "zod";
import { isLeadPhotoUrl } from "./photos";

// Option lists shared by the form and the server, from the client brief of
// 5 Dec 2026. Budget bands are qualification choices, not public minimums.
export const budgetOptions = ["Under $10k", "$10k to under $25k", "$25k to under $50k", "$50k to under $100k", "$100k to under $200k", "$200k+", "Not sure, I'd like guidance"];
export const timelineOptions = ["As soon as possible", "1 to 3 months", "3 to 6 months", "Next season", "Flexible"];

/**
 * Final revisions (10 Dec 2026): "Complete outdoor transformation" and the
 * "Landscape Design & Build" category are one choice, shown under this label.
 */
export const DESIGN_BUILD_CHOICE = "Complete Landscape Design & Build";
export const serviceChoiceLabel = (c: { title: string; slug?: string }) =>
  c.slug === "landscape-design-build" || c.title === "Landscape Design & Build" ? DESIGN_BUILD_CHOICE : c.title;

/** Broad choice offered with the categories (client brief). */
export const generalServiceOptions = ["Design guidance"];
export const sourceOptions = ["Google search", "Google ads", "Referral from a friend or neighbor", "Saw our work nearby", "Social media", "Other"];

/** Every service a visitor can pick: categories and their sub-pages. */
export const serviceOptionsFrom = (categories: { title: string; slug?: string; subServices: { title: string }[] }[]) => [
  ...generalServiceOptions,
  ...categories.flatMap((c) => [serviceChoiceLabel(c), ...c.subServices.map((s) => s.title)]),
];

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
      z.url().refine(isLeadPhotoUrl, "Invalid photo."),
    )
    .max(8)
    .default([]),
  landingPage: optional,
  utm: optional,
});

export type Lead = z.infer<typeof leadSchema>;

export type FieldErrors = Partial<Record<keyof Lead | "form", string>>;
