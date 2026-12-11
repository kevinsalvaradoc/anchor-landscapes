/**
 * Applies only the retired-wording swaps (scripts/brief-wording.ts) to the
 * few records that carry them: the home page global and the town pages.
 * A small, fast alternative to the full seed when the database connection is
 * unreliable. Safe to re-run; text edited in /admin no longer matches.
 *   bunx payload run scripts/apply-wording.ts
 */
import { getPayload } from "payload";
import config from "@payload-config";
import { rewordDeep } from "./brief-wording";
import { upgradeHome } from "./home-upgrade";

const payload = await getPayload({ config });

await upgradeHome(payload);

const home = await payload.findGlobal({ slug: "home-page", depth: 0 });
const data: Record<string, unknown> = {};
for (const key of ["trustPoints", "faqs"] as const) {
  const { value, changed } = rewordDeep(home[key]);
  if (changed) data[key] = value;
}
if (Object.keys(data).length) {
  await payload.updateGlobal({ slug: "home-page", data: data as never });
  payload.logger.info(`Home page reworded: ${Object.keys(data).join(", ")}`);
}

for (const slug of ["winnetka-il", "lake-forest-il"]) {
  const { docs } = await payload.find({ collection: "towns", where: { slug: { equals: slug } }, limit: 1, depth: 0 });
  const doc = docs[0];
  if (!doc) continue;
  const { value, changed } = rewordDeep(doc.localContent);
  if (changed) {
    await payload.update({ collection: "towns", id: doc.id, data: { localContent: value }, depth: 0 });
    payload.logger.info(`Reworded towns/${slug}`);
  }
}
payload.logger.info("Wording applied.");
process.exit(0);
