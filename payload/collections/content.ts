import type { Access, CollectionConfig } from "payload";
import { anyone, signedIn } from "../access";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks";
import { faqsField, paragraphsField, seoField, slugField, textList, titleBodyList } from "../fields";

const contentAccess = { read: anyone, create: signedIn, update: signedIn, delete: signedIn };
// Visitors (and the public REST API) only see what the site shows.
const publishedOnly: Access = ({ req }) => (req.user ? true : { _status: { equals: "published" } });
const verifiedOnly: Access = ({ req }) => (req.user ? true : { verified: { equals: true } });
const contentHooks = { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] };

export const ServiceCategories: CollectionConfig = {
  slug: "service-categories",
  labels: { singular: "Service category", plural: "Service categories" },
  admin: { useAsTitle: "title", group: "Services", defaultColumns: ["title", "code", "order"] },
  defaultSort: "order",
  access: contentAccess,
  hooks: contentHooks,
  fields: [
    { name: "title", type: "text", required: true },
    slugField("title"),
    { name: "code", label: "Sheet code", type: "text", required: true, admin: { position: "sidebar", description: "e.g. L-3" } },
    { name: "order", type: "number", required: true, admin: { position: "sidebar" } },
    { name: "summary", type: "textarea", required: true, maxLength: 160 },
    { name: "photo", type: "upload", relationTo: "media" },
    paragraphsField("intro", "Introduction"),
    titleBodyList("benefits", "Homeowner benefits (3)"),
    titleBodyList("included", "What's included"),
    titleBodyList("considerations", "Planned for Chicago yards"),
    faqsField,
    seoField,
  ],
};

export const ServicePages: CollectionConfig = {
  slug: "service-pages",
  labels: { singular: "Service page", plural: "Service pages" },
  admin: { useAsTitle: "title", group: "Services", defaultColumns: ["title", "category"] },
  access: contentAccess,
  hooks: contentHooks,
  fields: [
    { name: "title", type: "text", required: true },
    slugField("title"),
    { name: "category", type: "relationship", relationTo: "service-categories", required: true, admin: { position: "sidebar" } },
    { name: "order", type: "number", admin: { position: "sidebar" } },
    { name: "summary", type: "textarea", required: true, maxLength: 160 },
    paragraphsField("intro", "Introduction"),
    titleBodyList("benefits", "Homeowner benefits (3)"),
    textList("scope", "How the work is built (steps)"),
    textList("materials", "Materials"),
    textList("costFactors", "What affects the price"),
    { name: "related", label: "Often built together", type: "relationship", relationTo: ["service-pages", "service-categories"], hasMany: true },
    faqsField,
    seoField,
  ],
};

const wordCount = (v: unknown) => (typeof v === "string" ? v.split(/\s+/).filter(Boolean).length : 0);

export const Towns: CollectionConfig = {
  slug: "towns",
  labels: { singular: "Town page", plural: "Town pages" },
  admin: { useAsTitle: "name", group: "Pages", defaultColumns: ["name", "county"] },
  defaultSort: "name",
  access: contentAccess,
  hooks: contentHooks,
  fields: [
    { name: "name", type: "text", required: true },
    slugField("name, plus -il (e.g. winnetka-il)"),
    { name: "county", type: "text", required: true },
    { name: "intro", type: "textarea", required: true },
    textList("notes", "What we plan for here"),
    {
      name: "localContent",
      label: "Local content",
      type: "textarea",
      admin: {
        description:
          "Written for this town: lots, soil, permits, neighborhoods. Separate paragraphs with a blank line. Never the same text with the name swapped. At least 300 words before the page goes live.",
      },
      validate: (v: unknown) => (!v || wordCount(v) >= 300 ? true : `At least 300 words (now ${wordCount(v)}).`),
    },
    textList("neighborhoods", "Neighborhoods"),
    { name: "featuredServices", label: "Services to feature first", type: "relationship", relationTo: "service-categories", hasMany: true, maxRows: 3 },
    faqsField,
    seoField,
  ],
};

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  admin: { useAsTitle: "name", group: "Content", defaultColumns: ["name", "town", "verified"] },
  access: { ...contentAccess, read: verifiedOnly },
  hooks: contentHooks,
  fields: [
    { name: "quote", type: "textarea", required: true },
    { name: "name", label: "Customer name", type: "text", required: true },
    { name: "town", type: "text" },
    { name: "source", type: "select", options: ["Google", "Houzz", "Direct"] },
    {
      name: "verified",
      label: "Real review, customer agreed to publish",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar", description: "Only verified testimonials appear on the website." },
    },
  ],
};

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: { useAsTitle: "title", group: "Content", defaultColumns: ["title", "town", "featured", "_status"] },
  versions: { drafts: true },
  access: { ...contentAccess, read: publishedOnly },
  hooks: contentHooks,
  fields: [
    { name: "title", type: "text", required: true },
    slugField("title"),
    { name: "featured", label: "Show on the homepage", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
    {
      name: "consent",
      label: "Homeowner agreed to publish these photos and details",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar", description: "The project appears on the website only when this is ticked. Never show the street address." },
    },
    { name: "town", type: "text", required: true, admin: { description: "Town only, e.g. Winnetka. Never the street address." } },
    { name: "services", type: "relationship", relationTo: "service-categories", hasMany: true },
    {
      type: "row",
      fields: [
        { name: "completed", label: "Completed (month and year)", type: "text", admin: { placeholder: "June 2026" } },
        { name: "duration", label: "How long it took (verified)", type: "text", admin: { placeholder: "3 weeks" } },
      ],
    },
    { name: "investmentRange", label: "Investment range (only if the homeowner approved)", type: "text", admin: { placeholder: "$50,000 to $100,000" } },
    { name: "scope", type: "textarea" },
    { name: "vision", label: "The homeowner's vision", type: "textarea" },
    { name: "approach", label: "Design approach", type: "textarea" },
    { name: "result", label: "Finished result", type: "textarea" },
    textList("materials", "Materials"),
    { name: "challenges", type: "textarea" },
    paragraphsField("story", "The story"),
    { name: "cover", label: "Main photo (finished)", type: "upload", relationTo: "media", required: true },
    { name: "plan", label: "Design drawing (optional)", type: "upload", relationTo: "media" },
    {
      name: "pairs",
      label: "Before and after pairs",
      type: "array",
      admin: { description: "Same spot, same angle, before and after." },
      fields: [
        { name: "before", type: "upload", relationTo: "media", required: true },
        { name: "after", type: "upload", relationTo: "media", required: true },
        { name: "caption", type: "text" },
      ],
    },
    { name: "gallery", type: "upload", relationTo: "media", hasMany: true },
    { name: "testimonial", type: "relationship", relationTo: "testimonials" },
    seoField,
  ],
};
