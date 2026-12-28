import { isSold, type OrderStatus } from './order-status'
import { internationalPhone } from './whatsapp'

export const RANGES = ['7d', '30d', '13w', '12m'] as const
export type Range = (typeof RANGES)[number]

export const toRange = (value: unknown): Range =>
  RANGES.find((range) => range === value) ?? '30d'

export interface AnalyticsOrder {
  status: OrderStatus
  total: number
  createdAt: string
  name: string
  phone: string
  items?: { name: string; quantity: number; lineTotal: number }[] | null
}

const HOUR_MS = 60 * 60 * 1000
const DAY_MS = 24 * HOUR_MS
const QATAR_OFFSET_MS = 3 * HOUR_MS // Qatar has no summer time.

/** A date whose UTC parts read as the clock in Qatar. */
const inQatar = (time: number) => new Date(time + QATAR_OFFSET_MS)
const fromQatar = (year: number, month: number, day: number) =>
  Date.UTC(year, month, day) - QATAR_OFFSET_MS

export function qatarDayStart(now: number): number {
  const date = inQatar(now)
  return fromQatar(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
}

export interface Period {
  start: number
  /** The same stretch one period earlier, up to the same moment, so a part day compares fairly. */
  previousStart: number
  previousEnd: number
  /** Start of each column in the chart, oldest first. */
  buckets: number[]
}

export function periodFor(range: Range, now: number): Period {
  if (range === '12m') {
    const date = inQatar(now)
    const [year, month] = [date.getUTCFullYear(), date.getUTCMonth()]
    const buckets = Array.from({ length: 12 }, (_, index) => fromQatar(year, month - 11 + index, 1))
    // The last day of February in a leap year has no match a year earlier.
    const daysInMonth = new Date(Date.UTC(year - 1, month + 1, 0)).getUTCDate()
    const day = Math.min(date.getUTCDate(), daysInMonth)
    return {
      start: buckets[0]!,
      previousStart: fromQatar(year - 1, month - 11, 1),
      previousEnd: fromQatar(year - 1, month, day) + (now - qatarDayStart(now)),
      buckets,
    }
  }
  const [count, days] = { '7d': [7, 1], '30d': [30, 1], '13w': [13, 7] }[range] as [number, number]
  const length = count * days * DAY_MS
  const start = qatarDayStart(now) + DAY_MS - length
  return {
    start,
    previousStart: start - length,
    previousEnd: now - length,
    buckets: Array.from({ length: count }, (_, index) => start + index * days * DAY_MS),
  }
}

/** Only orders the shop accepted count as sales. */
const isSale = ({ status }: { status: OrderStatus }) => isSold(status)

export function totalsOf(orders: AnalyticsOrder[]) {
  const sold = orders.filter(isSale)
  const sales = sold.reduce((sum, order) => sum + order.total, 0)
  return {
    received: orders.length,
    orders: sold.length,
    sales,
    average: sold.length ? sales / sold.length : 0,
    /** Share of received orders that were accepted, from 0 to 1. */
    confirmedRate: orders.length ? sold.length / orders.length : 0,
  }
}

/** Change against the earlier value, from -1 up. Undefined when there is nothing to compare with. */
export const changeFrom = (current: number, previous: number) =>
  previous > 0 ? (current - previous) / previous : undefined

export function analyse(
  orders: AnalyticsOrder[],
  buckets: number[],
  /** Phones of customers who bought before this period. */
  earlierPhones: string[],
  /** Order lines keep the name in the customer's language. This gives one name for both. */
  nameOf: (name: string) => string,
) {
  const sold = orders.filter(isSale)

  const timeline = buckets.map((start) => ({ start, sales: 0, orders: 0 }))
  for (const order of sold) {
    const time = Date.parse(order.createdAt)
    const bucket = timeline.findLast(({ start }) => start <= time)
    if (!bucket) continue
    bucket.sales += order.total
    bucket.orders += 1
  }

  const products = new Map<string, { name: string; sales: number; quantity: number }>()
  for (const item of sold.flatMap((order) => order.items ?? [])) {
    const name = nameOf(item.name)
    const product = products.get(name) ?? { name, sales: 0, quantity: 0 }
    product.sales += item.lineTotal
    product.quantity += item.quantity
    products.set(name, product)
  }

  const customers = new Map<string, { name: string; phone: string; sales: number; orders: number }>()
  for (const order of sold) {
    const phone = internationalPhone(order.phone)
    const customer = customers.get(phone) ?? { name: order.name, phone, sales: 0, orders: 0 }
    customer.sales += order.total
    customer.orders += 1
    customers.set(phone, customer)
  }
  const known = new Set(earlierPhones.map(internationalPhone))

  // When people order, whether or not the order was accepted.
  const weekdays = Array<number>(7).fill(0)
  const hours = Array<number>(24).fill(0)
  const statuses: Record<OrderStatus, number> = { new: 0, confirmed: 0, delivered: 0, cancelled: 0 }
  for (const order of orders) {
    const date = inQatar(Date.parse(order.createdAt))
    weekdays[date.getUTCDay()]! += 1
    hours[date.getUTCHours()]! += 1
    statuses[order.status] += 1
  }

  const bySales = (a: { sales: number }, b: { sales: number }) => b.sales - a.sales
  return {
    timeline,
    products: [...products.values()].sort(bySales),
    customers: [...customers.values()].sort(bySales),
    returning: [...customers.values()].filter(
      ({ phone, orders: count }) => count > 1 || known.has(phone),
    ).length,
    weekdays,
    hours,
    statuses,
  }
}

/** Round steps for a chart axis, from 0 to at least `max`. */
export function axisTicks(max: number): number[] {
  if (max <= 0) return [0, 1]
  const rough = max / 4
  const power = 10 ** Math.floor(Math.log10(rough))
  const step = Math.max(1, [1, 2, 5, 10].map((n) => n * power).find((n) => n >= rough)!)
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, index) => index * step)
}
