import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { resendAdapter } from "@payloadcms/email-resend";
import { importExportPlugin } from "@payloadcms/plugin-import-export";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Leads } from "./payload/collections/leads";
import { Media } from "./payload/collections/media";
import { Projects, ServiceCategories, ServicePages, Testimonials, Towns } from "./payload/collections/content";
import { Users } from "./payload/collections/users";
import { globals } from "./payload/globals";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/*
 * Payload CMS: Anchor's editor at /admin. Content and leads live in Anchor's
 * own Postgres database (Neon in production, docker-compose locally).
 * serverURL is also Payload's CSRF allowlist, so previews use their own URL.
 */
const previewHost =
  process.env.VERCEL_ENV === "preview" ? process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL : undefined;
const serverURL = previewHost ? `https://${previewHost}` : process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

// Origins allowed to use the admin session: the site (apex and www) and, on
// previews, the deployment's own URLs.
const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
const wwwVariant = siteOrigin?.replace(/^https:\/\/(?!www\.)/, "https://www.");
const csrf = [
  siteOrigin,
  wwwVariant,
  ...[process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL].filter(Boolean).map((h) => `https://${h}`),
].filter((o): o is string => Boolean(o));

export default buildConfig({
  serverURL,
  csrf,
  secret: process.env.PAYLOAD_SECRET ?? "",
  admin: {
    user: Users.slug,
    theme: "light",
    meta: { titleSuffix: " | Anchor Admin", icons: [{ rel: "icon", type: "image/png", url: "/brand/anchor-mark.png" }] },
    components: {
      graphics: { Logo: "/payload/admin/graphics#Logo", Icon: "/payload/admin/graphics#Icon" },
      beforeDashboard: ["/payload/admin/welcome#Welcome"],
    },
    importMap: { baseDir: dirname },
  },
  // Leads first: it's what the team opens most
  collections: [Leads, ServiceCategories, ServicePages, Projects, Towns, Testimonials, Media, Users],
  globals,
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || process.env.DATABASE_URL || "" },
    migrationDir: path.resolve(dirname, "payload/migrations"),
    // Dev pushes schema changes to the local database only. Any remote database
    // (Neon) gets committed migrations, even when a script runs in dev mode.
    push: process.env.NODE_ENV !== "production" && /@(localhost|127\.0\.0\.1)[:/]/.test(process.env.DATABASE_URI || process.env.DATABASE_URL || ""),
  }),
  // Password resets and admin invites. Without a key, Payload logs emails to the console.
  ...(process.env.RESEND_API_KEY
    ? {
        email: resendAdapter({
          defaultFromAddress: process.env.LEAD_FROM_EMAIL?.match(/<([^>]+)>/)?.[1] ?? process.env.LEAD_FROM_EMAIL ?? "website@anchorlandscapes.com",
          defaultFromName: "Anchor Landscapes",
          apiKey: process.env.RESEND_API_KEY,
        }),
      }
    : {}),
  plugins: [
    // CSV export of consultation requests from the list view (no import)
    importExportPlugin({
      collections: [{ slug: "leads", export: { disableJobsQueue: true, disableSave: true, format: "csv" }, import: false }],
    }),
    // Photos in Vercel Blob in production; ./media locally
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true,
      collections: { media: { disablePayloadAccessControl: true } },
      // Upload straight from the browser to Blob: phone photos exceed Vercel's 4.5 MB request limit.
      clientUploads: true,
      token: process.env.BLOB_READ_WRITE_TOKEN ?? "",
    }),
  ],
  graphQL: { disable: true },
  upload: { limits: { fileSize: 25 * 1024 * 1024 } },
  sharp,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  telemetry: false,
});
