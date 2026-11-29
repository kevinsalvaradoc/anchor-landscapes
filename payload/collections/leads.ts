import type { CollectionConfig } from "payload";
import { signedIn } from "../access";

/** Consultation requests. Created by the website (server-side, access overridden); staff update the status. */
export const Leads: CollectionConfig = {
  slug: "leads",
  labels: { singular: "Consultation request", plural: "Consultation requests" },
  admin: {
    useAsTitle: "name",
    group: "Leads",
    defaultColumns: ["name", "town", "services", "budget", "status", "createdAt"],
    listSearchableFields: ["name", "email", "phone", "address"],
  },
  defaultSort: "-createdAt",
  access: { read: signedIn, create: () => false, update: signedIn, delete: signedIn },
  fields: [
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: ["new", "contacted", "site visit", "quoted", "won", "lost"].map((v) => ({ label: v[0].toUpperCase() + v.slice(1), value: v })),
      admin: { position: "sidebar" },
    },
    { name: "notes", label: "Internal notes", type: "textarea", admin: { position: "sidebar" } },
    { type: "row", fields: [{ name: "name", type: "text", required: true }, { name: "phone", type: "text", required: true }, { name: "email", type: "email", required: true }] },
    { type: "row", fields: [{ name: "address", type: "text", required: true }, { name: "town", type: "text" }, { name: "zip", type: "text" }] },
    { name: "services", type: "text", hasMany: true },
    { type: "row", fields: [{ name: "budget", type: "text" }, { name: "timeline", type: "text" }, { name: "source", label: "Heard about us", type: "text" }] },
    { name: "description", type: "textarea" },
    { name: "photoUrls", label: "Photos", type: "text", hasMany: true },
    { type: "row", fields: [{ name: "landingPage", type: "text" }, { name: "utm", label: "Campaign (UTM)", type: "text" }] },
  ],
};
