import Link from 'next/link'
import type { ServerProps } from 'payload'
import type { ReactNode } from 'react'

import {
  analyse,
  axisTicks,
  changeFrom,
  periodFor,
  RANGES,
  toRange,
  totalsOf,
  type AnalyticsOrder,
  type Range,
} from '@/lib/analytics'
import { formatPrice, formatWeight } from '@/lib/format'
import { adminLocale, ORDER_STATUSES } from '@/lib/order-status'
import { isAvailable } from '@/lib/stock'

import { ColumnChart } from './ColumnChart'

const TOP_COUNT = 6
const HOUR_MS = 60 * 60 * 1000

const LABELS = {
  en: {
    title: 'Analytics',
    ranges: { '7d': '7 days', '30d': '30 days', '13w': '13 weeks', '12m': '12 months' } satisfies Record<Range, string>,
    range: 'Period',
    sales: 'Sales',
    orders: 'Orders',
    average: 'Average order',
    rate: 'Confirmation rate',
    versus: 'vs the period before',
    noEarlier: 'Nothing earlier to compare',
    points: 'pts',
    salesByDay: 'Sales by day (QAR)',
    salesByWeek: 'Sales by week (QAR)',
    salesByMonth: 'Sales by month (QAR)',
    weekFrom: (date: string) => `Week from ${date}`,
    period: 'Date',
    table: 'Show as a table',
    products: 'Best sellers',
    sold: (count: number) => `${count} sold`,
    statuses: 'Order status',
    weekdays: 'Busiest days',
    hours: 'Busiest hours',
    hour: 'Hour',
    received: (count: number) => `${count} ${count === 1 ? 'order' : 'orders'}`,
    customers: 'Top customers',
    customerCount: (all: number, returning: number) => `${all} customers, ${returning} ordered more than once`,
    stock: 'Out of stock',
    stockEmpty: 'Everything is in stock.',
    allSizes: 'All sizes',
    empty: 'No confirmed orders in this period.',
    emptyReceived: 'No orders in this period.',
    note: 'Sales count confirmed and delivered orders, on the day they were placed. Confirmation rate is their share of all orders received. Times are in Qatar.',
  },
  ar: {
    title: 'التحليلات',
    ranges: { '7d': '7 أيام', '30d': '30 يومًا', '13w': '13 أسبوعًا', '12m': '12 شهرًا' } satisfies Record<Range, string>,
    range: 'الفترة',
    sales: 'المبيعات',
    orders: 'الطلبات',
    average: 'متوسط الطلب',
    rate: 'نسبة التأكيد',
    versus: 'مقارنة بالفترة السابقة',
    noEarlier: 'لا توجد فترة سابقة للمقارنة',
    points: 'نقطة',
    salesByDay: 'المبيعات حسب اليوم (ر.ق)',
    salesByWeek: 'المبيعات حسب الأسبوع (ر.ق)',
    salesByMonth: 'المبيعات حسب الشهر (ر.ق)',
    weekFrom: (date: string) => `الأسبوع من ${date}`,
    period: 'التاريخ',
    table: 'عرض كجدول',
    products: 'الأكثر مبيعًا',
    sold: (count: number) => `الكمية: ${count}`,
    statuses: 'حالة الطلبات',
    weekdays: 'أكثر الأيام طلبًا',
    hours: 'أكثر الساعات طلبًا',
    hour: 'الساعة',
    received: (count: number) => `الطلبات: ${count}`,
    customers: 'أفضل العملاء',
    customerCount: (all: number, returning: number) => `العملاء: ${all}، منهم ${returning} طلبوا أكثر من مرة`,
    stock: 'غير متوفر',
    stockEmpty: 'جميع المنتجات متوفرة.',
    allSizes: 'كل الأوزان',
    empty: 'لا توجد طلبات مؤكدة في هذه الفترة.',
    emptyReceived: 'لا توجد طلبات في هذه الفترة.',
    note: 'تشمل المبيعات الطلبات المؤكدة والتي تم توصيلها، حسب يوم الطلب. ونسبة التأكيد هي حصتها من كل الطلبات المستلمة. الأوقات بتوقيت قطر.',
  },
}

type Localized = Partial<Record<'en' | 'ar', string>>

/** How the shop is doing over the chosen period. Everything comes from the saved orders. */
export async function Analytics({ payload, user, i18n, searchParams }: ServerProps) {
  if (!user) return null
  const locale = adminLocale(i18n.language)
  const labels = LABELS[locale]
  const range = toRange(searchParams?.range)
  const now = new Date().getTime()
  const period = periodFor(range, now)

  const access = { overrideAccess: false, user, pagination: false, depth: 0 } as const
  const iso = (time: number) => new Date(time).toISOString()
  const [current, previous, earlier, products, bundles] = await Promise.all([
    payload.find({
      ...access,
      collection: 'orders',
      where: { createdAt: { greater_than_equal: iso(period.start) } },
      select: { status: true, total: true, createdAt: true, name: true, phone: true, items: true },
    }),
    payload.find({
      ...access,
      collection: 'orders',
      where: {
        createdAt: {
          greater_than_equal: iso(period.previousStart),
          less_than: iso(period.previousEnd),
        },
      },
      select: { status: true, total: true, createdAt: true, name: true, phone: true },
    }),
    payload.find({
      ...access,
      collection: 'orders',
      where: {
        createdAt: { less_than: iso(period.start) },
        status: { in: ['confirmed', 'delivered'] },
      },
      select: { phone: true },
    }),
    payload.find({
      ...access,
      collection: 'products',
      locale: 'all',
      select: { name: true, inStock: true, variants: true },
    }),
    payload.find({
      ...access,
      collection: 'bundles',
      locale: 'all',
      select: { name: true, inStock: true },
    }),
  ])

  const localName = (name: unknown) => {
    const names = name as Localized
    return names[locale] ?? names.en ?? names.ar ?? ''
  }
  const names = new Map<string, string>()
  for (const { name } of [...products.docs, ...bundles.docs]) {
    for (const each of Object.values(name as unknown as Localized)) names.set(each, localName(name))
  }

  const orders = current.docs as AnalyticsOrder[]
  const totals = totalsOf(orders)
  const before = totalsOf(previous.docs as AnalyticsOrder[])
  const result = analyse(
    orders,
    period.buckets,
    earlier.docs.map(({ phone }) => phone),
    (name) => names.get(name) ?? name,
  )

  const intl = locale === 'ar' ? 'ar-u-nu-latn' : 'en-GB'
  const dateFormat = (options: Intl.DateTimeFormatOptions) => {
    const format = new Intl.DateTimeFormat(intl, { timeZone: 'Asia/Qatar', ...options })
    return (time: number) => format.format(time)
  }
  const numbers = new Intl.NumberFormat(intl, { maximumFractionDigits: 1 })
  const price = (amount: number) => formatPrice(Math.round(amount), locale)
  const percent = (share: number) => `${numbers.format(Math.round(share * 100))}%`

  const monthly = range === '12m'
  const shortDate = dateFormat(monthly ? { month: 'short' } : { day: 'numeric', month: 'short' })
  const longDate = dateFormat(
    monthly
      ? { month: 'long', year: 'numeric' }
      : { weekday: range === '13w' ? undefined : 'long', day: 'numeric', month: 'long' },
  )

  // 4 January 1970 was a Sunday, the first working day in Qatar.
  const weekday = new Intl.DateTimeFormat(intl, { weekday: 'long', timeZone: 'UTC' })
  const hourName = new Intl.DateTimeFormat(intl, { hour: 'numeric', hour12: true, timeZone: 'UTC' })

  const stock = [
    ...products.docs.flatMap((product) => {
      const missing = product.variants.filter((variant) => !isAvailable(variant))
      if (product.inStock && missing.length === 0) return []
      const all = !product.inStock || missing.length === product.variants.length
      return {
        href: `/admin/collections/products/${product.id}`,
        name: localName(product.name),
        detail: all
          ? labels.allSizes
          : missing.map(({ grams }) => formatWeight(grams, locale)).join(locale === 'ar' ? '، ' : ', '),
      }
    }),
    ...bundles.docs
      .filter((bundle) => !bundle.inStock)
      .map((bundle) => ({
        href: `/admin/collections/bundles/${bundle.id}`,
        name: localName(bundle.name),
        detail: '',
      })),
  ]

  const salesTicks = axisTicks(Math.max(...result.timeline.map(({ sales }) => sales)))
  const hourTicks = axisTicks(Math.max(...result.hours))

  return (
    <section className="hm-overview" aria-labelledby="hm-analytics-title">
      <div className="hm-heading">
        <h2 id="hm-analytics-title">{labels.title}</h2>
        <nav className="hm-ranges" aria-label={labels.range}>
          {RANGES.map((each) => (
            <Link
              key={each}
              href={`/admin?range=${each}`}
              scroll={false}
              aria-current={each === range ? 'true' : undefined}
            >
              {labels.ranges[each]}
            </Link>
          ))}
        </nav>
      </div>

      <div className="hm-stats">
        <Tile label={labels.sales} value={price(totals.sales)}>
          <Change change={changeFrom(totals.sales, before.sales)} />
        </Tile>
        <Tile label={labels.orders} value={numbers.format(totals.orders)}>
          <Change change={changeFrom(totals.orders, before.orders)} />
        </Tile>
        <Tile label={labels.average} value={price(totals.average)}>
          <Change change={changeFrom(totals.average, before.average)} />
        </Tile>
        <Tile
          label={labels.rate}
          value={totals.received ? percent(totals.confirmedRate) : '–'}
        >
          <Change
            change={
              before.received && totals.received
                ? totals.confirmedRate - before.confirmedRate
                : undefined
            }
            unit={` ${labels.points}`}
          />
        </Tile>
      </div>

      <Panel
        title={monthly ? labels.salesByMonth : range === '13w' ? labels.salesByWeek : labels.salesByDay}
      >
        {totals.orders === 0 ? (
          <Empty>{labels.empty}</Empty>
        ) : (
          <ColumnChart
            key={range}
            name={labels.sales}
            columns={result.timeline.map(({ start, sales, orders: count }) => ({
              label: shortDate(start),
              title: range === '13w' ? labels.weekFrom(longDate(start)) : longDate(start),
              value: sales,
              details: [price(sales), labels.received(count)],
            }))}
            ticks={salesTicks.map((value) => ({ value, label: numbers.format(value) }))}
            tableLabel={labels.table}
            headings={[labels.period, labels.sales, labels.orders]}
          />
        )}
      </Panel>

      <div className="hm-grid">
        <Panel title={labels.products}>
          {result.products.length === 0 ? (
            <Empty>{labels.empty}</Empty>
          ) : (
            <Bars
              rows={result.products.slice(0, TOP_COUNT).map(({ name, sales, quantity }) => ({
                name,
                detail: labels.sold(quantity),
                value: sales,
                display: price(sales),
              }))}
            />
          )}
        </Panel>

        <Panel title={labels.customers}>
          {result.customers.length === 0 ? (
            <Empty>{labels.empty}</Empty>
          ) : (
            <>
              <p className="hm-panel__note">
                {labels.customerCount(result.customers.length, result.returning)}
              </p>
              <ul className="hm-list">
                {result.customers.slice(0, TOP_COUNT).map((customer) => (
                  <li key={customer.phone}>
                    <span>
                      <bdi>{customer.name}</bdi>
                      <small>{labels.received(customer.orders)}</small>
                    </span>
                    <strong>{price(customer.sales)}</strong>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Panel>

        <Panel title={labels.hours}>
          {totals.received === 0 ? (
            <Empty>{labels.emptyReceived}</Empty>
          ) : (
            <ColumnChart
              key={range}
              name={labels.hours}
              columns={result.hours.map((count, hour) => ({
                label: hourName.format(hour * HOUR_MS),
                title: hourName.format(hour * HOUR_MS),
                value: count,
                details: [labels.received(count)],
              }))}
              ticks={hourTicks.map((value) => ({ value, label: numbers.format(value) }))}
              tableLabel={labels.table}
              headings={[labels.hour, labels.orders]}
            />
          )}
        </Panel>

        <Panel title={labels.weekdays}>
          {totals.received === 0 ? (
            <Empty>{labels.emptyReceived}</Empty>
          ) : (
            <Bars
              rows={result.weekdays.map((count, day) => ({
                name: weekday.format((day + 3) * 24 * HOUR_MS),
                value: count,
                display: numbers.format(count),
              }))}
            />
          )}
        </Panel>

        <Panel title={labels.statuses}>
          {totals.received === 0 ? (
            <Empty>{labels.emptyReceived}</Empty>
          ) : (
            <Bars
              rows={ORDER_STATUSES.map(({ value, label }) => ({
                name: label[locale],
                value: result.statuses[value],
                display: numbers.format(result.statuses[value]),
              }))}
            />
          )}
        </Panel>

        <Panel title={labels.stock}>
          {stock.length === 0 ? (
            <Empty>{labels.stockEmpty}</Empty>
          ) : (
            <ul className="hm-list">
              {stock.map(({ href, name, detail }) => (
                <li key={href}>
                  <Link href={href}>{name}</Link>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
      <p className="hm-footnote">{labels.note}</p>
    </section>
  )

  function Change({ change, unit = '%' }: { change?: number; unit?: string }) {
    if (change === undefined) return <small>{labels.noEarlier}</small>
    const amount = Math.round(change * 100)
    const direction = amount > 0 ? 'up' : amount < 0 ? 'down' : 'same'
    return (
      <small>
        <b className={`hm-change hm-change--${direction}`}>
          {{ up: '▲', down: '▼', same: '' }[direction]} {numbers.format(Math.abs(amount))}
          {unit}
        </b>{' '}
        {labels.versus}
      </small>
    )
  }
}

function Tile({ label, value, children }: { label: string; value: string; children: ReactNode }) {
  return (
    <div className="hm-stat">
      <span>{label}</span>
      <strong>{value}</strong>
      {children}
    </div>
  )
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="hm-panel hm-panel--padded">
      <h3>{title}</h3>
      {children}
    </div>
  )
}

const Empty = ({ children }: { children: ReactNode }) => <p className="hm-panel__note">{children}</p>

/** Bars with the value written next to each one, so they need no axis or tooltip. */
function Bars({
  rows,
}: {
  rows: { name: string; detail?: string; value: number; display: string }[]
}) {
  const top = Math.max(1, ...rows.map(({ value }) => value))
  return (
    <ul className="hm-bars">
      {rows.map(({ name, detail, value, display }) => (
        <li key={name}>
          <span>
            <bdi>{name}</bdi>
            {detail && <small>{detail}</small>}
          </span>
          <strong>{display}</strong>
          <div className="hm-bars__track" aria-hidden>
            <div style={{ inlineSize: `${(value / top) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}
