import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "orders_items" ADD COLUMN "photo_id" integer;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "orders_items_photo_idx" ON "orders_items" USING btree ("photo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "orders_items" DROP CONSTRAINT "orders_items_photo_id_media_id_fk";
  
  DROP INDEX "orders_items_photo_idx";
  ALTER TABLE "orders_items" DROP COLUMN "photo_id";`)
}
