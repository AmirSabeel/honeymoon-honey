'use server'

import config from '@payload-config'
import { sql } from '@payloadcms/db-postgres'
import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { APIError, createLocalReq, getPayload } from 'payload'
import { z } from 'zod'

import { cartLinesSchema, priceCart } from '@/lib/cart'
import { customerSchema, type CustomerField } from '@/lib/order'
import { saveStaffOrder } from '@/lib/save-order'

// Server actions are public endpoints, so each one checks who is calling and what they sent.
async function signedIn() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) throw new Error('Unauthorized')
  return { payload, user }
}

const count = z.number().int().min(0).max(1_000_000)
const variantId = z.string().max(64)
const stockSchema = z.discriminatedUnion('mode', [
  // `from` is the count the staff member saw. If an order changed it since, nothing is saved.
  z.object({ mode: z.literal('set'), variantId, to: count.nullable(), from: count.nullable() }),
  z.object({ mode: z.literal('add'), variantId, amount: count }),
])

export type StockChange = z.input<typeof stockSchema>

const toCount = (value: unknown) => (value === null || value === undefined ? null : Number(value))

export async function changeStock(
  input: StockChange,
): Promise<{ saved: boolean; stock: number | null }> {
  const { payload } = await signedIn()
  const change = stockSchema.parse(input)
  const db = payload.db.drizzle

  const result = await db.execute(
    change.mode === 'add'
      ? sql`UPDATE products_variants SET stock = COALESCE(stock, 0) + ${change.amount}
            WHERE id = ${change.variantId} RETURNING stock`
      : sql`UPDATE products_variants SET stock = ${change.to}
            WHERE id = ${change.variantId} AND stock IS NOT DISTINCT FROM ${change.from}::numeric
            RETURNING stock`,
  )
  if (result.rows[0]) {
    revalidatePath('/', 'layout')
    return { saved: true, stock: toCount(result.rows[0].stock) }
  }
  const current = await db.execute(
    sql`SELECT stock FROM products_variants WHERE id = ${change.variantId}`,
  )
  return { saved: false, stock: toCount(current.rows[0]?.stock) }
}

const staffOrderSchema = z.object({
  lines: cartLinesSchema.min(1),
  language: z.enum(['en', 'ar']),
  source: z.enum(['whatsapp', 'phone', 'instagram', 'shop', 'other']),
  status: z.enum(['new', 'confirmed']),
  adminLanguage: z.enum(['en', 'ar']),
})

export type StaffOrderInput = z.input<typeof staffOrderSchema> & {
  customer: { name: string; phone: string; email: string; note: string }
}

export type StaffOrderResult =
  | { status: 'saved'; id: number; number: string }
  | { status: 'invalid'; fields: CustomerField[] }
  | { status: 'stock' }
  | { status: 'refused'; message: string }

export async function createStaffOrder(input: StaffOrderInput): Promise<StaffOrderResult> {
  const { payload, user } = await signedIn()
  const { lines, adminLanguage, ...extra } = staffOrderSchema.parse(input)
  const customer = customerSchema.safeParse(input.customer)
  if (!customer.success) {
    const fields = customer.error.issues.map((issue) => issue.path[0] as CustomerField)
    return { status: 'invalid', fields: [...new Set(fields)] }
  }

  const cart = await priceCart(lines, extra.language)
  if (cart.unavailable.length > 0 || cart.limited.length > 0) return { status: 'stock' }

  const req = await createLocalReq({ user }, payload)
  req.i18n.language = adminLanguage
  try {
    return { status: 'saved', ...(await saveStaffOrder(payload, cart, customer.data, extra, req)) }
  } catch (error) {
    // Another order took the last jars between the check above and saving.
    if (error instanceof APIError && error.isPublic) {
      return { status: 'refused', message: error.message }
    }
    throw error
  }
}
