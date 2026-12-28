import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_orders_source" AS ENUM('website', 'whatsapp', 'phone', 'instagram', 'shop', 'other');
  ALTER TABLE "orders" ADD COLUMN "email" varchar;
  ALTER TABLE "orders" ADD COLUMN "source" "enum_orders_source" DEFAULT 'website';
  ALTER TABLE "orders" ADD COLUMN "phone_key" varchar;
  ALTER TABLE "orders" ADD COLUMN "stock_units" jsonb;
  ALTER TABLE "orders" ADD COLUMN "stock_taken" boolean DEFAULT false;
  ALTER TABLE "products_variants" ADD COLUMN "stock" numeric;
  CREATE INDEX "orders_phone_key_idx" ON "orders" USING btree ("phone_key");`)

  // Earlier orders get the same phone key that new ones do, so customers can track them too.
  await db.execute(sql`
    UPDATE "orders" SET "phone_key" = CASE WHEN length(d.digits) = 8 THEN '974' || d.digits ELSE d.digits END
    FROM (SELECT "id", regexp_replace(regexp_replace("phone", '[^0-9]', '', 'g'), '^00', '') AS digits FROM "orders") d
    WHERE d."id" = "orders"."id"`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "orders_phone_key_idx";
  ALTER TABLE "orders" DROP COLUMN "email";
  ALTER TABLE "orders" DROP COLUMN "source";
  ALTER TABLE "orders" DROP COLUMN "phone_key";
  ALTER TABLE "orders" DROP COLUMN "stock_units";
  ALTER TABLE "orders" DROP COLUMN "stock_taken";
  ALTER TABLE "products_variants" DROP COLUMN "stock";
  DROP TYPE "public"."enum_orders_source";`)
}
