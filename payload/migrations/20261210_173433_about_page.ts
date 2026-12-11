import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "about_page_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_founder_bio" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"period" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_companies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"body" varchar NOT NULL,
  	"photo_id" integer
  );
  
  CREATE TABLE "about_page_standards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar NOT NULL
  );
  
  CREATE TABLE "about_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_heading" varchar,
  	"hero_intro" varchar,
  	"hero_photo_id" integer,
  	"story_heading" varchar,
  	"founder_name" varchar,
  	"founder_role" varchar,
  	"founder_tagline" varchar,
  	"founder_photo_id" integer,
  	"timeline_heading" varchar,
  	"background_heading" varchar,
  	"background_intro" varchar,
  	"standards_heading" varchar,
  	"philosophy" varchar,
  	"cta_heading" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "about_page_story" ADD CONSTRAINT "about_page_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_founder_bio" ADD CONSTRAINT "about_page_founder_bio_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_timeline" ADD CONSTRAINT "about_page_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_companies" ADD CONSTRAINT "about_page_companies_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page_companies" ADD CONSTRAINT "about_page_companies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_standards" ADD CONSTRAINT "about_page_standards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_hero_photo_id_media_id_fk" FOREIGN KEY ("hero_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_founder_photo_id_media_id_fk" FOREIGN KEY ("founder_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "about_page_story_order_idx" ON "about_page_story" USING btree ("_order");
  CREATE INDEX "about_page_story_parent_id_idx" ON "about_page_story" USING btree ("_parent_id");
  CREATE INDEX "about_page_founder_bio_order_idx" ON "about_page_founder_bio" USING btree ("_order");
  CREATE INDEX "about_page_founder_bio_parent_id_idx" ON "about_page_founder_bio" USING btree ("_parent_id");
  CREATE INDEX "about_page_timeline_order_idx" ON "about_page_timeline" USING btree ("_order");
  CREATE INDEX "about_page_timeline_parent_id_idx" ON "about_page_timeline" USING btree ("_parent_id");
  CREATE INDEX "about_page_companies_order_idx" ON "about_page_companies" USING btree ("_order");
  CREATE INDEX "about_page_companies_parent_id_idx" ON "about_page_companies" USING btree ("_parent_id");
  CREATE INDEX "about_page_companies_photo_idx" ON "about_page_companies" USING btree ("photo_id");
  CREATE INDEX "about_page_standards_order_idx" ON "about_page_standards" USING btree ("_order");
  CREATE INDEX "about_page_standards_parent_id_idx" ON "about_page_standards" USING btree ("_parent_id");
  CREATE INDEX "about_page_hero_photo_idx" ON "about_page" USING btree ("hero_photo_id");
  CREATE INDEX "about_page_founder_photo_idx" ON "about_page" USING btree ("founder_photo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "about_page_story" CASCADE;
  DROP TABLE "about_page_founder_bio" CASCADE;
  DROP TABLE "about_page_timeline" CASCADE;
  DROP TABLE "about_page_companies" CASCADE;
  DROP TABLE "about_page_standards" CASCADE;
  DROP TABLE "about_page" CASCADE;`)
}
