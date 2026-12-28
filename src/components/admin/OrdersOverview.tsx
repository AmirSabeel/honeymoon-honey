import Link from 'next/link'
import type { ServerProps, Where } from 'payload'

import { formatPrice } from '@/lib/format'
import { adminLocale, type OrderStatus } from '@/lib/order-status'

import { StatusBadge } from './StatusBadge'

const ORDERS_URL = '/admin/collections/orders'
const LIST_LENGTH = 8
const TIME_ZONE = 'Asia/Qatar'
const QATAR_OFFSET = '+03:00' // Qatar has no summer time.

const LABELS = {
  en: { title: 'Orders', toConfirm: 'To confirm', toDeliver: 'To deliver', count: 'Confirmed this month', sales: 'Sales this month', open: 'Open orders', all: 'All orders', empty: 'No open orders. New ones appear here.', order: 'Order', customer: 'Customer', status: 'Status', total: 'Total', time: 'Received' },
  ar: { title: 'الطلبات', toConfirm: 'بانتظار التأكيد', toDeliver: 'بانتظار التوصيل', count: 'طلبات مؤكدة هذا الشهر', sales: 'مبيعات هذا الشهر', open: 'الطلبات المفتوحة', all: 'كل الطلبات', empty: 'لا توجد طلبات مفتوحة. ستظهر الطلبات الجديدة هنا.', order: 'الطلب', customer: 'العميل', status: 'الحالة', total: 'الإجمالي', time: 'وقت الاستلام' },
}

function monthStart() {
  const [year, month] = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format().split('-')
  return new Date(`${year}-${month}-01T00:00:00${QATAR_OFFSET}`).toISOString()
}

// The same shape the list's own filter writes, so the filter shows there and can be cleared.
const filteredUrl = (status: OrderStatus) =>
  `${ORDERS_URL}?${new URLSearchParams({ 'where[or][0][and][0][status][equals]': status })}`

/** First thing on the dashboard: what needs doing, then how the month is going. */
export async function OrdersOverview({ payload, user, i18n }: ServerProps) {
  if (!user) return null
  const locale = adminLocale(i18n.language)
  const labels = LABELS[locale]
  const access = { collection: 'orders', overrideAccess: false, user } as const
  const count = (where: Where) => payload.count({ ...access, where })

  const [toConfirm, toDeliver, month, open] = await Promise.all([
    count({ status: { equals: 'new' } }),
    count({ status: { equals: 'confirmed' } }),
    payload.find({
      ...access,
      where: {
        status: { in: ['confirmed', 'delivered'] },
        createdAt: { greater_than_equal: monthStart() },
      },
      select: { total: true },
      pagination: false,
    }),
    payload.find({
      ...access,
      where: { status: { in: ['new', 'confirmed'] } },
      sort: '-createdAt',
      limit: LIST_LENGTH,
      depth: 0,
    }),
  ])
  const sales = month.docs.reduce((sum, order) => sum + order.total, 0)
  const time = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-u-nu-latn' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: TIME_ZONE,
  })

  return (
    <section className="hm-overview" aria-labelledby="hm-overview-title">
      <h1 id="hm-overview-title">{labels.title}</h1>
      <div className="hm-stats">
        <Link
          href={filteredUrl('new')}
          className={`hm-stat ${toConfirm.totalDocs ? 'hm-stat--alert' : ''}`}
        >
          <span>{labels.toConfirm}</span>
          <strong>{toConfirm.totalDocs}</strong>
        </Link>
        <Link href={filteredUrl('confirmed')} className="hm-stat">
          <span>{labels.toDeliver}</span>
          <strong>{toDeliver.totalDocs}</strong>
        </Link>
        <div className="hm-stat">
          <span>{labels.count}</span>
          <strong>{month.docs.length}</strong>
        </div>
        <div className="hm-stat">
          <span>{labels.sales}</span>
          <strong>{formatPrice(sales, locale)}</strong>
        </div>
      </div>

      <div className="hm-panel">
        <div className="hm-panel__head">
          <h2>{labels.open}</h2>
          <Link href={ORDERS_URL}>{labels.all}</Link>
        </div>
        {open.docs.length === 0 ? (
          <p className="hm-empty">{labels.empty}</p>
        ) : (
          <table className="hm-open">
            <thead>
              <tr>
                <th scope="col">{labels.order}</th>
                <th scope="col">{labels.customer}</th>
                <th scope="col">{labels.status}</th>
                <th scope="col">{labels.total}</th>
                <th scope="col" className="hm-open__time">
                  {labels.time}
                </th>
              </tr>
            </thead>
            <tbody>
              {open.docs.map((order) => (
                <tr key={order.id}>
                  <td>
                    <Link href={`${ORDERS_URL}/${order.id}`} className="hm-open__link">
                      {order.number ?? order.id}
                    </Link>
                  </td>
                  <td>
                    <bdi>{order.name}</bdi>
                  </td>
                  <td>
                    <StatusBadge status={order.status} locale={locale} />
                  </td>
                  <td>{formatPrice(order.total, locale)}</td>
                  <td className="hm-open__time">{time.format(new Date(order.createdAt))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}
