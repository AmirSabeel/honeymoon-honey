'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { useState, type FormEvent } from 'react'

import { trackOrder, type TrackResult } from '@/app/(site)/actions'
import { formatPrice } from '@/lib/format'
import type { OrderStatus } from '@/lib/order-status'
import type { TrackedOrder } from '@/lib/track-order'

const STEPS = ['new', 'confirmed', 'delivered'] as const

export function TrackOrder() {
  const t = useTranslations('track')
  // The link in an order update already carries the order number.
  const linkedOrder = useSearchParams().get('order') ?? ''
  const [result, setResult] = useState<TrackResult>()
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBusy(true)
    setFailed(false)
    try {
      setResult(
        await trackOrder({
          number: String(data.get('number') ?? ''),
          phone: String(data.get('phone') ?? ''),
        }),
      )
    } catch {
      setResult(undefined)
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  const problem = failed ? 'failed' : result?.status !== 'found' ? result?.status : undefined
  const [first, ...others] = result?.status === 'found' ? result.orders : []

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.5fr]">
      <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-card bg-mist p-5 sm:p-7">
        <div>
          <label htmlFor="track-number" className="mb-2 block text-sm font-medium">
            {t('number')}
          </label>
          <input
            id="track-number"
            name="number"
            defaultValue={linkedOrder}
            placeholder="HM-1001"
            autoComplete="off"
            autoCapitalize="characters"
            maxLength={20}
            dir="ltr"
            className="field rtl:text-end"
          />
        </div>
        <div>
          <label htmlFor="track-phone" className="mb-2 block text-sm font-medium">
            {t('phone')}
          </label>
          <input
            id="track-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={40}
            dir="ltr"
            className="field rtl:text-end"
          />
        </div>
        <button type="submit" disabled={busy} className="btn-primary w-full">
          {busy ? t('searching') : t('submit')}
        </button>
        {problem && (
          <p role="alert" className="rounded-2xl bg-honey/25 px-4 py-3 text-sm">
            {t(problem)}
          </p>
        )}
      </form>

      <div aria-live="polite" className="space-y-10">
        {first && <OrderCard order={first} />}
        {others.length > 0 && (
          <section>
            <h2 className="card-title mb-5">{t('others')}</h2>
            <div className="space-y-5">
              {others.map((order) => (
                <OrderCard key={order.number} order={order} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

function OrderCard({ order }: { order: TrackedOrder }) {
  const t = useTranslations('track')
  const locale = useLocale()
  const date = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-u-nu-latn' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'Asia/Qatar',
  }).format(new Date(order.createdAt))

  return (
    <article className="rounded-card border border-line p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="card-title">
          <bdi>{order.number}</bdi>
        </h3>
        <p className="text-sm text-muted">{date}</p>
      </div>
      <Progress status={order.status} />
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {order.items.map((item, index) => (
          <li key={index} className="flex justify-between gap-6 py-3">
            <span>
              {item.quantity} × <bdi>{item.name}</bdi>
              {item.detail && <bdi className="block text-sm text-muted">{item.detail}</bdi>}
            </span>
            <span className="shrink-0">{formatPrice(item.lineTotal, locale)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between font-medium">
        {t('total')} <span>{formatPrice(order.total, locale)}</span>
      </p>
    </article>
  )
}

function Progress({ status }: { status: OrderStatus }) {
  const t = useTranslations('track')
  if (status === 'cancelled') {
    return <p className="mt-4 font-medium text-sale">{t('steps.cancelled')}</p>
  }
  const reached = STEPS.indexOf(status)
  return (
    <>
      <ol className="mt-6 grid grid-cols-3 gap-2">
        {STEPS.map((step, index) => (
          <li
            key={step}
            aria-current={index === reached ? 'step' : undefined}
            className={`border-t-4 pt-2 text-sm ${
              index <= reached ? 'border-leaf font-medium' : 'border-line text-muted'
            }`}
          >
            {t(`steps.${step}`)}
          </li>
        ))}
      </ol>
      {status === 'new' && <p className="mt-4 text-sm text-muted">{t('waiting')}</p>}
    </>
  )
}
