'use server'

import { hasLocale } from 'next-intl'

import { routing, type Locale } from '@/i18n/routing'
import { cartLinesSchema, priceCart, type PricedCart } from '@/lib/cart'
import type { CartLine } from '@/lib/cart-line'
import { getSettings } from '@/lib/catalog'
import { customerSchema, trackSchema, type CustomerField } from '@/lib/order'
import { parseOrderNumber } from '@/lib/order-number'
import { saveOrder } from '@/lib/save-order'
import { findCustomerOrders, type TrackedOrder } from '@/lib/track-order'
import { buildOrderMessage, internationalPhone, whatsappUrl } from '@/lib/whatsapp'

// Server actions are public endpoints, so every argument is checked here.
const checkLocale = (locale: string): Locale =>
  hasLocale(routing.locales, locale) ? locale : routing.defaultLocale

export async function getPricedCart(lines: CartLine[], locale: Locale): Promise<PricedCart> {
  return priceCart(cartLinesSchema.parse(lines), checkLocale(locale))
}

export type OrderResult =
  | { status: 'ready'; url: string }
  | { status: 'invalid'; fields: CustomerField[] }
  | { status: 'changed' }

export async function createOrder(input: {
  lines: CartLine[]
  locale: Locale
  /** The total the customer saw, so a price change is never sent unnoticed. */
  expectedTotal: number
  customer: { name: string; phone: string; email: string; note: string }
}): Promise<OrderResult> {
  const locale = checkLocale(input.locale)
  const lines = cartLinesSchema.min(1).parse(input.lines)

  const customer = customerSchema.safeParse(input.customer)
  if (!customer.success) {
    const fields = customer.error.issues.map((issue) => issue.path[0] as CustomerField)
    return { status: 'invalid', fields: [...new Set(fields)] }
  }

  const [cart, settings] = await Promise.all([priceCart(lines, locale), getSettings(locale)])
  if (
    cart.unavailable.length > 0 ||
    cart.limited.length > 0 ||
    cart.total !== input.expectedTotal
  ) {
    return { status: 'changed' }
  }

  const number = await saveOrder(cart, customer.data, locale)
  const message = buildOrderMessage(
    settings.orderTemplate,
    { ...customer.data, number, lines: cart.lines, total: cart.total },
    locale,
  )
  return { status: 'ready', url: whatsappUrl(settings.whatsappNumber, message) }
}

export type TrackResult =
  | { status: 'found'; orders: TrackedOrder[] }
  | { status: 'invalid' | 'missing' | 'busy' }

/** Needs the order number and the phone together, so knowing one of them shows nothing. */
export async function trackOrder(input: { number: string; phone: string }): Promise<TrackResult> {
  const parsed = trackSchema.safeParse(input)
  const number = parsed.data && parseOrderNumber(parsed.data.number)
  if (!parsed.success || !number) return { status: 'invalid' }

  const orders = await findCustomerOrders(number, internationalPhone(parsed.data.phone))
  if (orders === 'busy') return { status: 'busy' }
  return orders.length > 0 ? { status: 'found', orders } : { status: 'missing' }
}
