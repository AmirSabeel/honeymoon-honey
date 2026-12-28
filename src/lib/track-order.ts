import 'server-only'

import config from '@payload-config'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

import type { Order } from '@/payload-types'

import { isSold, type OrderStatus } from './order-status'
import { rateLimiter } from './rate-limit'

const MAX_ORDERS = 20

// Order numbers run in sequence, so this limits how many someone can try.
const withinLimit = rateLimiter(20, 10 * 60 * 1000)

/** Only what the customer needs. The name, phone, email and notes stay in the admin. */
export interface TrackedOrder {
  number: string
  status: OrderStatus
  createdAt: string
  total: number
  items: { name: string; detail: string; quantity: number; lineTotal: number }[]
}

const toTracked = (order: Order): TrackedOrder => ({
  number: order.number ?? '',
  status: order.status,
  createdAt: order.createdAt,
  total: order.total,
  items: (order.items ?? []).map((item) => ({
    name: item.name,
    detail: item.detail ?? '',
    quantity: item.quantity,
    lineTotal: item.lineTotal,
  })),
})

/** The order that matches both the number and the phone, then the customer's other orders. */
export async function findCustomerOrders(
  number: string,
  phoneKey: string,
): Promise<TrackedOrder[] | 'busy'> {
  const address = (await headers()).get('x-forwarded-for') ?? 'unknown'
  if (!withinLimit(address)) return 'busy'

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'orders',
    where: { number: { equals: number }, phoneKey: { equals: phoneKey } },
    limit: 1,
    depth: 0,
  })
  const order = docs[0]
  if (!order) return []

  // Anyone can place an order with someone else's phone number. Only an order the shop has
  // confirmed with the customer opens the rest.
  if (!isSold(order.status)) return [toTracked(order)]

  const others = await payload.find({
    collection: 'orders',
    where: { phoneKey: { equals: phoneKey }, id: { not_equals: order.id } },
    sort: '-createdAt',
    limit: MAX_ORDERS - 1,
    depth: 0,
  })
  return [order, ...others.docs].map(toTracked)
}
