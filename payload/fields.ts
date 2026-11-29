import type { Field } from "payload";

export const slugField = (from: string): Field => ({
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: { position: "sidebar", description: `Part of the page address. Lowercase words joined by hyphens, from the ${from}.` },
  validate: (v: unknown) => (typeof v === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v) ? true : "Use lowercase letters, numbers and hyphens."),
});

export const seoField: Field = {
  name: "seo",
  label: "Search engine (SEO)",
  type: "group",
  admin: { description: "Optional. Leave empty to use the page title and summary." },
  fields: [
    { name: "title", type: "text", maxLength: 60, admin: { description: "Shown in Google results. Under 60 characters." } },
    { name: "description", type: "textarea", maxLength: 155, admin: { description: "Under 155 characters." } },
    { name: "image", type: "upload", relationTo: "media" },
  ],
};

export const faqsField: Field = {
  name: "faqs",
  label: "Questions and answers",
  type: "array",
  fields: [
    { name: "question", type: "text", required: true },
    { name: "answer", type: "textarea", required: true },
  ],
};

/** A list of plain paragraphs (keeps the site's typography in code, not in the editor). */
export const paragraphsField = (name: string, label: string): Field => ({
  name,
  label,
  type: "array",
  fields: [{ name: "text", type: "textarea", required: true }],
});

export const titleBodyList = (name: string, label: string): Field => ({
  name,
  label,
  type: "array",
  fields: [
    { name: "title", type: "text", required: true },
    { name: "body", type: "textarea", required: true },
  ],
});

export const textList = (name: string, label: string): Field => ({
  name,
  label,
  type: "array",
  fields: [{ name: "value", label: "Item", type: "text", required: true }],
});
