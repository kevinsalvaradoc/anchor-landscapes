import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "service_categories_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar NOT NULL
  );
  
  CREATE TABLE "service_pages_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar NOT NULL
  );
  
  ALTER TABLE "service_categories_benefits" ADD CONSTRAINT "service_categories_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_pages_benefits" ADD CONSTRAINT "service_pages_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "service_categories_benefits_order_idx" ON "service_categories_benefits" USING btree ("_order");
  CREATE INDEX "service_categories_benefits_parent_id_idx" ON "service_categories_benefits" USING btree ("_parent_id");
  CREATE INDEX "service_pages_benefits_order_idx" ON "service_pages_benefits" USING btree ("_order");
  CREATE INDEX "service_pages_benefits_parent_id_idx" ON "service_pages_benefits" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "service_categories_benefits" CASCADE;
  DROP TABLE "service_pages_benefits" CASCADE;`)
}
