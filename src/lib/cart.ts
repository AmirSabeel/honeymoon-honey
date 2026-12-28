import 'server-only'

import { z } from 'zod'

import type { Locale } from '@/i18n/routing'

import { findBundles, findProducts, type Photo } from './catalog'
import { MAX_LINES, MAX_QUANTITY, lineKey, type CartLine } from './cart-line'
import type { Price } from './pricing'

export const cartLinesSchema = z
  .array(
    z.discriminatedUnion('type', [
      z.object({
        type: z.literal('product'),
        id: z.number().int().positive(),
        variantId: z.string().max(64),
        quantity: z.number().int().min(1).max(MAX_QUANTITY),
      }),
      z.object({
        type: z.literal('bundle'),
        id: z.number().int().positive(),
        quantity: z.number().int().min(1).max(MAX_QUANTITY),
      }),
    ]),
  )
  .max(MAX_LINES)

export interface PricedLine {
  key: string
  name: string
  detail: string
  href: string
  photo?: Photo
  price: Price
  quantity: number
  lineTotal: number
}

export interface PricedCart {
  lines: PricedLine[]
  total: number
  /** Keys of lines that no longer exist or are out of stock. */
  unavailable: string[]
}

/** Prices always come from the database. The browser only sends ids and quantities. */
export async function priceCart(lines: CartLine[], locale: Locale): Promise<PricedCart> {
  const idsOf = (type: CartLine['type']) =>
    lines.filter((line) => line.type === type).map((line) => line.id)
  const productIds = idsOf('product')
  const bundleIds = idsOf('bundle')

  const [products, bundles] = await Promise.all([
    productIds.length ? findProducts(locale, { id: { in: productIds } }) : [],
    bundleIds.length ? findBundles(locale, { id: { in: bundleIds } }) : [],
  ])

  const cart: PricedCart = { lines: [], total: 0, unavailable: [] }

  for (const line of lines) {
    const key = lineKey(line)
    const priced = line.type === 'product' ? priceProduct(line) : priceBundle(line)
    if (!priced) {
      cart.unavailable.push(key)
      continue
    }
    const lineTotal = priced.price.amount * line.quantity
    cart.lines.push({ key, ...priced, quantity: line.quantity, lineTotal })
    cart.total += lineTotal
  }
  return cart

  function priceProduct(line: Extract<CartLine, { type: 'product' }>) {
    const product = products.find((item) => item.id === line.id)
    const variant = product?.variants.find((item) => item.id === line.variantId)
    if (!product || !variant?.inStock) return undefined
    return {
      name: product.name,
      detail: variant.label,
      href: `/products/${product.slug}`,
      photo: variant.photo ?? product.photos[0],
      price: variant.price,
    }
  }

  function priceBundle(line: Extract<CartLine, { type: 'bundle' }>) {
    const bundle = bundles.find((item) => item.id === line.id)
    if (!bundle?.inStock) return undefined
    return {
      name: bundle.name,
      detail: bundle.contents.map((item) => `${item.name} ${item.detail}`).join(locale === 'ar' ? '، ' : ', '),
      href: `/gift-boxes/${bundle.slug}`,
      photo: bundle.photos[0] ?? bundle.contents[0]?.photo,
      price: bundle.price,
    }
  }
}
