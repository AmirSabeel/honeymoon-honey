import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "products_highlights_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_highlights_items_locales" (
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "products_about_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_about_sections_locales" (
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "products_about_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_about_points_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  ALTER TABLE "products" ADD COLUMN "highlights_image_id" integer;
  ALTER TABLE "products_locales" ADD COLUMN "origin" varchar;
  ALTER TABLE "products_locales" ADD COLUMN "how_to_enjoy" varchar;
  ALTER TABLE "products_locales" ADD COLUMN "highlights_title" varchar;
  ALTER TABLE "products_highlights_items" ADD CONSTRAINT "products_highlights_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_highlights_items_locales" ADD CONSTRAINT "products_highlights_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_highlights_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_about_sections" ADD CONSTRAINT "products_about_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_about_sections_locales" ADD CONSTRAINT "products_about_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_about_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_about_points" ADD CONSTRAINT "products_about_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_about_points_locales" ADD CONSTRAINT "products_about_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_about_points"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_highlights_items_order_idx" ON "products_highlights_items" USING btree ("_order");
  CREATE INDEX "products_highlights_items_parent_id_idx" ON "products_highlights_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_highlights_items_locales_locale_parent_id_unique" ON "products_highlights_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_highlights_items_locales_parent_id_idx" ON "products_highlights_items_locales" USING btree ("_parent_id");
  CREATE INDEX "products_about_sections_order_idx" ON "products_about_sections" USING btree ("_order");
  CREATE INDEX "products_about_sections_parent_id_idx" ON "products_about_sections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_about_sections_locales_locale_parent_id_unique" ON "products_about_sections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_about_sections_locales_parent_id_idx" ON "products_about_sections_locales" USING btree ("_parent_id");
  CREATE INDEX "products_about_points_order_idx" ON "products_about_points" USING btree ("_order");
  CREATE INDEX "products_about_points_parent_id_idx" ON "products_about_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_about_points_locales_locale_parent_id_unique" ON "products_about_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_about_points_locales_parent_id_idx" ON "products_about_points_locales" USING btree ("_parent_id");
  ALTER TABLE "products" ADD CONSTRAINT "products_highlights_image_id_media_id_fk" FOREIGN KEY ("highlights_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "products_highlights_highlights_image_idx" ON "products" USING btree ("highlights_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products_highlights_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_highlights_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_about_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_about_sections_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_about_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_about_points_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "products_highlights_items" CASCADE;
  DROP TABLE "products_highlights_items_locales" CASCADE;
  DROP TABLE "products_about_sections" CASCADE;
  DROP TABLE "products_about_sections_locales" CASCADE;
  DROP TABLE "products_about_points" CASCADE;
  DROP TABLE "products_about_points_locales" CASCADE;
  ALTER TABLE "products" DROP CONSTRAINT "products_highlights_image_id_media_id_fk";
  
  DROP INDEX "products_highlights_highlights_image_idx";
  ALTER TABLE "products" DROP COLUMN "highlights_image_id";
  ALTER TABLE "products_locales" DROP COLUMN "origin";
  ALTER TABLE "products_locales" DROP COLUMN "how_to_enjoy";
  ALTER TABLE "products_locales" DROP COLUMN "highlights_title";`)
}
