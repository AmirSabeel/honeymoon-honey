import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "homepage_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "homepage_hero_slides_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  ALTER TABLE "homepage_uses_cards_locales" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "homepage_locales" ALTER COLUMN "uses_title" DROP NOT NULL;
  ALTER TABLE "homepage_hero_slides" ADD CONSTRAINT "homepage_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_hero_slides_locales" ADD CONSTRAINT "homepage_hero_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "homepage_hero_slides_order_idx" ON "homepage_hero_slides" USING btree ("_order");
  CREATE INDEX "homepage_hero_slides_parent_id_idx" ON "homepage_hero_slides" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_hero_slides_locales_locale_parent_id_unique" ON "homepage_hero_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_hero_slides_locales_parent_id_idx" ON "homepage_hero_slides_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage_hero_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_hero_slides_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "homepage_hero_slides" CASCADE;
  DROP TABLE "homepage_hero_slides_locales" CASCADE;
  ALTER TABLE "homepage_uses_cards_locales" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "homepage_locales" ALTER COLUMN "uses_title" SET NOT NULL;`)
}
