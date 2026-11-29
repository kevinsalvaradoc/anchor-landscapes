import type { CollectionConfig } from "payload";
import { anyone, signedIn } from "../access";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Photo", plural: "Photos" },
  admin: { group: "Content", description: "Project photos, design drawings and page images." },
  access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
  upload: {
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "image/heic", "image/heif"],
    imageSizes: [
      { name: "card", width: 900 },
      { name: "wide", width: 1920 },
    ],
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    {
      name: "alt",
      label: "Description (alt text)",
      type: "text",
      required: true,
      admin: { description: "Describe what the photo shows, for Google and for people using screen readers." },
    },
  ],
};
