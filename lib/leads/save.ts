import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createLead, hasDb } from "@/lib/cms";
import type { Lead } from "./fields";

/**
 * Save the request before anything is emailed: the Payload "leads" collection
 * when a database is connected, a local file in development otherwise.
 * Returns the saved id.
 */
export async function saveLead(lead: Lead): Promise<string> {
  const doc = {
    status: "new",
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    address: lead.address,
    town: lead.town,
    zip: lead.zip,
    services: lead.services,
    budget: lead.budget,
    timeline: lead.timeline,
    description: lead.description,
    photoUrls: lead.photoUrls,
    source: lead.source,
    landingPage: lead.landingPage,
    utm: lead.utm,
  };

  if (hasDb) return createLead(doc);

  if (process.env.NODE_ENV !== "production") {
    const dir = path.join(process.cwd(), ".leads");
    await mkdir(dir, { recursive: true });
    const id = `lead-${Date.now()}`;
    await writeFile(path.join(dir, `${id}.json`), JSON.stringify({ id, createdAt: new Date().toISOString(), ...doc }, null, 2));
    return id;
  }

  throw new Error("Lead storage is not configured (DATABASE_URI).");
}
