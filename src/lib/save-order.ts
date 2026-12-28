import 'server-only'

import { createHash } from 'node:crypto'

import config from '@payload-config'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

import type { Locale } from '@/i18n/routing'

import type { PricedCart } from './cart'
import type { Customer } from './order'
import { rateLimiter } from './rate-limit'

const SAME_ORDER_MS = 24 * 60 * 60 * 1000
const FIRST_NUMBER = 1000

// Generous, because many phones can share one mobile network address.
const withinLimit = rateLimiter(20, 10 * 60 * 1000)

const orderNumber = (id: number) => `HM-${FIRST_NUMBER + id}`

/**
 * Saves the order and returns its number. Returns nothing when it could not be saved: the customer
 * can still send the order on WhatsApp, so a problem here never costs a sale.
 */
export async function saveOrder(
  cart: PricedCart,
  customer: Customer,
  locale: Locale,
): Promise<string | undefined> {
  const payload = await getPayload({ config })
  try {
    const fingerprint = createHash('sha256')
      .update(
        JSON.stringify([
          customer.name,
          customer.phone,
          customer.note,
          cart.lines.map((line) => [line.key, line.quantity, line.price.amount]),
        ]),
      )
      .digest('hex')

    // Pressing the button again reopens the same order, until staff have dealt with it.
    const { docs } = await payload.find({
      collection: 'orders',
      where: {
        fingerprint: { equals: fingerprint },
        status: { equals: 'new' },
        createdAt: { greater_than: new Date(Date.now() - SAME_ORDER_MS).toISOString() },
      },
      limit: 1,
      depth: 0,
    })
    if (docs[0]) return orderNumber(docs[0].id)

    // Caddy replaces this header, so a visitor cannot choose its value.
    const address = (await headers()).get('x-forwarded-for') ?? 'unknown'
    if (!withinLimit(address)) {
      payload.logger.warn('Order not saved: too many orders from one address')
      return undefined
    }

    const order = await payload.create({
      collection: 'orders',
      depth: 0,
      data: {
        status: 'new',
        name: customer.name,
        phone: customer.phone,
        note: customer.note || null,
        items: cart.lines.map((line) => ({
          name: line.name,
          detail: line.detail,
          photo: line.photo?.id,
          quantity: line.quantity,
          unitPrice: line.price.amount,
          lineTotal: line.lineTotal,
        })),
        total: cart.total,
        language: locale,
        fingerprint,
      },
    })
    const number = orderNumber(order.id)
    await payload.update({ collection: 'orders', id: order.id, data: { number }, depth: 0 })
    return number
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Order not saved' })
    return undefined
  }
}
