import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_page_trust_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar NOT NULL
  );
  
  CREATE TABLE "home_page_why_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar NOT NULL
  );
  
  ALTER TABLE "home_page" ADD COLUMN "why_heading" varchar;
  ALTER TABLE "home_page_trust_points" ADD CONSTRAINT "home_page_trust_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_why_points" ADD CONSTRAINT "home_page_why_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_page_trust_points_order_idx" ON "home_page_trust_points" USING btree ("_order");
  CREATE INDEX "home_page_trust_points_parent_id_idx" ON "home_page_trust_points" USING btree ("_parent_id");
  CREATE INDEX "home_page_why_points_order_idx" ON "home_page_why_points" USING btree ("_order");
  CREATE INDEX "home_page_why_points_parent_id_idx" ON "home_page_why_points" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_page_trust_points" CASCADE;
  DROP TABLE "home_page_why_points" CASCADE;
  ALTER TABLE "home_page" DROP COLUMN "why_heading";`)
}
