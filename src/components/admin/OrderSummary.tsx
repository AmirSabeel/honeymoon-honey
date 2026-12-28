import type { Payload, UIFieldServerProps } from 'payload'

import { formatPrice } from '@/lib/format'
import { adminLocale, ORDER_SOURCES, ORDER_STATUSES, type OrderStatus } from '@/lib/order-status'
import { orderUpdateLinks } from '@/lib/order-updates'
import { siteUrl } from '@/lib/seo'
import type { Order } from '@/payload-types'

import { OrderActions, type UpdateLinks } from './OrderActions'

const LABELS = {
  en: { customer: 'Customer', phone: 'Phone', email: 'Email', source: 'Ordered through', language: 'Language', note: 'Customer note', item: 'Item', quantity: 'Quantity', price: 'Unit price', total: 'Total' },
  ar: { customer: 'العميل', phone: 'الهاتف', email: 'البريد الإلكتروني', source: 'مصدر الطلب', language: 'اللغة', note: 'ملاحظة العميل', item: 'المنتج', quantity: 'الكمية', price: 'سعر الوحدة', total: 'الإجمالي' },
}

const LANGUAGES = { en: 'English', ar: 'العربية' }

/** Small photos of the ordered jars, by photo id. */
async function findThumbnails(payload: Payload, order: Order) {
  const ids = (order.items ?? []).flatMap(({ photo }) =>
    photo ? [typeof photo === 'object' ? photo.id : photo] : [],
  )
  if (ids.length === 0) return new Map<number, string>()
  const { docs } = await payload.find({
    collection: 'media',
    where: { id: { in: ids } },
    depth: 0,
    pagination: false,
  })
  return new Map(docs.map((media) => [media.id, media.sizes?.thumbnail?.url ?? media.url ?? '']))
}

/** The order as the customer sent it. None of it can be edited, so it reads as a page, not a form. */
export async function OrderSummary({ data, i18n, payload }: UIFieldServerProps) {
  const order = data as Order
  const locale = adminLocale(i18n.language)
  const labels = LABELS[locale]
  const thumbnails = await findThumbnails(payload, order)
  const thumbnailOf = (photo: NonNullable<Order['items']>[number]['photo']) =>
    photo ? thumbnails.get(typeof photo === 'object' ? photo.id : photo) : undefined
  // One set of links per status, so the message is right as soon as the status is saved.
  const updates = Object.fromEntries(
    ORDER_STATUSES.map(({ value }) => [value, orderUpdateLinks(order, value, siteUrl)]),
  ) as Record<OrderStatus, UpdateLinks>
  const source = ORDER_SOURCES.find(({ value }) => value === order.source)
  return (
    <div className="hm-order">
      <OrderActions updates={updates} />

      <dl className="hm-facts">
        <div>
          <dt>{labels.customer}</dt>
          <dd>
            <bdi>{order.name}</bdi>
          </dd>
        </div>
        <div>
          <dt>{labels.phone}</dt>
          <dd>
            <a href={`tel:${order.phone}`} dir="ltr">
              {order.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>{labels.language}</dt>
          <dd>{LANGUAGES[order.language]}</dd>
        </div>
        {order.email && (
          <div>
            <dt>{labels.email}</dt>
            <dd>
              <bdi>{order.email}</bdi>
            </dd>
          </div>
        )}
        {source && (
          <div>
            <dt>{labels.source}</dt>
            <dd>{source.label[locale]}</dd>
          </div>
        )}
        {order.note && (
          <div className="hm-facts__wide">
            <dt>{labels.note}</dt>
            <dd>
              <bdi>{order.note}</bdi>
            </dd>
          </div>
        )}
      </dl>

      <table className="hm-items">
        <thead>
          <tr>
            <th scope="col">{labels.item}</th>
            <th scope="col">{labels.quantity}</th>
            <th scope="col" className="hm-items__price">
              {labels.price}
            </th>
            <th scope="col">{labels.total}</th>
          </tr>
        </thead>
        <tbody>
          {(order.items ?? []).map((item, index) => (
            <tr key={item.id ?? index}>
              <td>
                <div className="hm-items__product">
                  <span className="hm-items__photo">
                    {thumbnailOf(item.photo) && (
                      // The name is next to it, so the photo needs no description of its own.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumbnailOf(item.photo)} alt="" loading="lazy" />
                    )}
                  </span>
                  <div>
                    <strong>
                      <bdi>{item.name}</bdi>
                    </strong>
                    {item.detail && <bdi className="hm-items__detail">{item.detail}</bdi>}
                  </div>
                </div>
              </td>
              <td>{item.quantity}</td>
              <td className="hm-items__price">{formatPrice(item.unitPrice, locale)}</td>
              <td>{formatPrice(item.lineTotal, locale)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="hm-total">
        {labels.total} <strong>{formatPrice(order.total, locale)}</strong>
      </p>
    </div>
  )
}
