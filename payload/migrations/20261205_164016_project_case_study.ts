import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ADD COLUMN "consent" boolean DEFAULT false;
  ALTER TABLE "projects" ADD COLUMN "investment_range" varchar;
  ALTER TABLE "projects" ADD COLUMN "vision" varchar;
  ALTER TABLE "projects" ADD COLUMN "approach" varchar;
  ALTER TABLE "projects" ADD COLUMN "result" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_consent" boolean DEFAULT false;
  ALTER TABLE "_projects_v" ADD COLUMN "version_investment_range" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_vision" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_approach" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_result" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" DROP COLUMN "consent";
  ALTER TABLE "projects" DROP COLUMN "investment_range";
  ALTER TABLE "projects" DROP COLUMN "vision";
  ALTER TABLE "projects" DROP COLUMN "approach";
  ALTER TABLE "projects" DROP COLUMN "result";
  ALTER TABLE "_projects_v" DROP COLUMN "version_consent";
  ALTER TABLE "_projects_v" DROP COLUMN "version_investment_range";
  ALTER TABLE "_projects_v" DROP COLUMN "version_vision";
  ALTER TABLE "_projects_v" DROP COLUMN "version_approach";
  ALTER TABLE "_projects_v" DROP COLUMN "version_result";`)
}
