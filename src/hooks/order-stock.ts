import { sql } from '@payloadcms/db-postgres'
import {
  APIError,
  type CollectionAfterChangeHook,
  type CollectionBeforeChangeHook,
  type PayloadRequest,
} from 'payload'

import { adminLocale, isSold } from '@/lib/order-status'
import { mergeUnits, type StockUnit } from '@/lib/stock'
import { internationalPhone } from '@/lib/whatsapp'
import type { Order } from '@/payload-types'

import { revalidateSite } from './revalidate'

/** The transaction this request runs in, so a refused order also undoes its stock changes. */
async function database(req: PayloadRequest) {
  const { db } = req.payload
  const id = await req.transactionID
  const session = id ? db.sessions?.[id] : undefined
  return (session?.db as typeof db.drizzle | undefined) ?? db.drizzle
}

async function takeStock(req: PayloadRequest, units: StockUnit[]) {
  const db = await database(req)
  for (const { product, grams, quantity } of units) {
    // One statement, so two orders confirmed together can never sell the same jar.
    const taken = await db.execute(sql`
      UPDATE products_variants SET stock = stock - ${quantity}
      WHERE _parent_id = ${product} AND grams = ${grams} AND stock >= ${quantity}
      RETURNING id`)
    if (taken.rows.length > 0) continue

    const found = await db.execute(sql`
      SELECT stock FROM products_variants WHERE _parent_id = ${product} AND grams = ${grams}`)
    const left = found.rows[0]?.stock
    // Not counted, or no longer sold: there is nothing to take from.
    if (left === null || left === undefined) continue

    const locale = adminLocale(req.i18n?.language ?? 'en')
    const doc = await req.payload.findByID({ collection: 'products', id: product, locale, depth: 0, req })
    throw new APIError(
      locale === 'ar'
        ? `المخزون لا يكفي: ${doc.name}، ${grams} جم. المطلوب ${quantity} والمتوفر ${Number(left)}.`
        : `Not enough stock: ${doc.name}, ${grams} g. This order needs ${quantity} and ${Number(left)} are left.`,
      400,
      null,
      true,
    )
  }
}

async function returnStock(req: PayloadRequest, units: StockUnit[]) {
  const db = await database(req)
  for (const { product, grams, quantity } of units) {
    await db.execute(sql`
      UPDATE products_variants SET stock = stock + ${quantity}
      WHERE _parent_id = ${product} AND grams = ${grams} AND stock IS NOT NULL`)
  }
}

/** Confirming an order takes its jars out of stock. Cancelling or reopening it puts them back. */
export const moveOrderStock: CollectionBeforeChangeHook<Order> = async ({
  data,
  originalDoc,
  operation,
  req,
}) => {
  const phone = data.phone ?? originalDoc?.phone
  if (phone) data.phoneKey = internationalPhone(phone)

  const sold = isSold(data.status ?? originalDoc?.status ?? 'new')
  const units = mergeUnits(
    ((operation === 'create' ? data.stockUnits : originalDoc?.stockUnits) ?? []) as StockUnit[],
  )

  let moves = sold
  if (operation === 'update' && originalDoc) {
    // Claims the move first, so two people pressing Confirm together take the stock once.
    const claimed = await (await database(req)).execute(sql`
      UPDATE orders SET stock_taken = ${sold}
      WHERE id = ${originalDoc.id} AND COALESCE(stock_taken, false) <> ${sold}
      RETURNING id`)
    moves = claimed.rows.length > 0
  }
  if (moves && units.length > 0) {
    await (sold ? takeStock(req, units) : returnStock(req, units))
    req.context.stockMoved = true
  }
  data.stockTaken = sold
  return data
}

export const refreshShopAfterStockMove: CollectionAfterChangeHook = ({ doc, req }) => {
  if (req.context.stockMoved) revalidateSite(req)
  return doc
}
