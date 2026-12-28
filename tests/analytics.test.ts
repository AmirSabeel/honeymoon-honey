import { describe, expect, it } from 'vitest'

import {
  analyse,
  axisTicks,
  changeFrom,
  periodFor,
  totalsOf,
  type AnalyticsOrder,
} from '@/lib/analytics'

const at = (text: string) => Date.parse(text)
const now = at('2026-12-28T12:00:00+03:00')

const order = (data: Partial<AnalyticsOrder>): AnalyticsOrder => ({
  status: 'delivered',
  total: 100,
  createdAt: '2026-12-28T10:00:00+03:00',
  name: 'Aisha',
  phone: '55551234',
  ...data,
})

describe('periodFor', () => {
  it('counts whole days in Qatar, today included', () => {
    const period = periodFor('7d', now)
    expect(period.start).toBe(at('2026-12-22T00:00:00+03:00'))
    expect(period.previousStart).toBe(at('2026-12-15T00:00:00+03:00'))
    expect(period.previousEnd).toBe(at('2026-12-21T12:00:00+03:00'))
    expect(period.buckets).toHaveLength(7)
  })

  it('uses calendar months for a year', () => {
    const period = periodFor('12m', now)
    expect(period.start).toBe(at('2026-01-01T00:00:00+03:00'))
    expect(period.buckets.at(-1)).toBe(at('2026-12-01T00:00:00+03:00'))
    expect(period.previousEnd).toBe(at('2025-12-28T12:00:00+03:00'))
  })

  it('stays inside February after a leap day', () => {
    expect(periodFor('12m', at('2028-02-29T12:00:00+03:00')).previousEnd).toBe(
      at('2027-02-28T12:00:00+03:00'),
    )
  })
})

it('counts only accepted orders as sales', () => {
  const orders = [order({}), order({ status: 'confirmed', total: 50 }), order({ status: 'new' }), order({ status: 'cancelled' })]
  expect(totalsOf(orders)).toEqual({ received: 4, orders: 2, sales: 150, average: 75, confirmedRate: 0.5 })
  expect(totalsOf([]).average).toBe(0)
})

it('has no change to show without earlier sales', () => {
  expect(changeFrom(150, 100)).toBe(0.5)
  expect(changeFrom(150, 0)).toBeUndefined()
})

describe('analyse', () => {
  const run = (orders: AnalyticsOrder[], earlier: string[] = []) =>
    analyse(orders, periodFor('7d', now).buckets, earlier, (name) =>
      name === 'عسل السدر' ? 'Sidr Honey' : name,
    )

  it('puts a late evening order on its day in Qatar', () => {
    const { timeline, hours, weekdays } = run([order({ createdAt: '2026-12-27T21:30:00Z' })])
    expect(timeline.at(-1)).toMatchObject({ sales: 100, orders: 1 })
    expect(hours[0]).toBe(1)
    expect(weekdays[1]).toBe(1)
  })

  it('adds up a product ordered in both languages', () => {
    const { products } = run([
      order({ items: [{ name: 'Sidr Honey', quantity: 2, lineTotal: 200 }] }),
      order({ items: [{ name: 'عسل السدر', quantity: 1, lineTotal: 100 }] }),
    ])
    expect(products).toEqual([{ name: 'Sidr Honey', quantity: 3, sales: 300 }])
  })

  it('recognises a customer with and without the country code', () => {
    const { customers, returning } = run([order({}), order({ phone: '+97455551234' }), order({ phone: '55550000' })])
    expect(customers.map((customer) => customer.orders)).toEqual([2, 1])
    expect(returning).toBe(1)
    expect(run([order({})], ['+97455551234']).returning).toBe(1)
  })
})

it('gives round axis steps', () => {
  expect(axisTicks(893)).toEqual([0, 500, 1000])
  expect(axisTicks(3)).toEqual([0, 1, 2, 3])
  expect(axisTicks(0)).toEqual([0, 1])
})
