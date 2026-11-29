/**
 * Creates the first admin account from ADMIN_EMAIL / ADMIN_PASSWORD so nobody
 * else can claim /admin/create-first-user on a fresh database. Does nothing if
 * any user already exists. Run by scripts/vercel-build.sh when both are set.
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... bun run payload run scripts/create-admin.ts
 */
import { getPayload } from "payload";
import config from "@payload-config";

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
const payload = await getPayload({ config });

const existing = await payload.count({ collection: "users" });
if (existing.totalDocs > 0) {
  payload.logger.info("Admin already exists; nothing to do.");
} else if (!email || !password || password.length < 12) {
  payload.logger.warn("No users yet: set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters) to create the first admin.");
} else {
  await payload.create({ collection: "users", data: { email, password, name: "Anchor admin" } });
  payload.logger.info(`Created the first admin: ${email}`);
}
process.exit(0);
