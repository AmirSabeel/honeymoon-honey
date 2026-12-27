'use client'

import { Trash2 } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useRef, useState, type FormEvent } from 'react'

import { createOrder, getPricedCart } from '@/app/(site)/actions'
import { Link } from '@/i18n/navigation'
import type { PricedCart } from '@/lib/cart'
import { cart, useCartLines } from '@/lib/cart-store'
import { formatPrice } from '@/lib/format'
import type { CustomerField } from '@/lib/order'

import { WhatsAppIcon } from './icons'
import { PriceTag } from './PriceTag'
import { QuantityPicker } from './QuantityPicker'

type Notice = 'removed' | 'pricesChanged' | 'failed'

export function Bag({ deliveryNote }: { deliveryNote?: string | null }) {
  const t = useTranslations('bag')
  const locale = useLocale()
  const lines = useCartLines()
  const [priced, setPriced] = useState<PricedCart>()
  const [refresh, setRefresh] = useState(0)
  const [notice, setNotice] = useState<Notice>()
  const [invalid, setInvalid] = useState<CustomerField[]>([])
  const [sending, setSending] = useState(false)
  const [orderUrl, setOrderUrl] = useState<string>()
  const form = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (!lines || lines.length === 0) return
    let current = true
    getPricedCart(lines, locale).then(
      (result) => {
        if (!current) return
        setPriced(result)
        if (result.unavailable.length > 0) {
          cart.remove(...result.unavailable)
          setNotice('removed')
        }
      },
      () => current && setNotice('failed'),
    )
    return () => {
      current = false
    }
  }, [lines, locale, refresh])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!lines || !priced) return
    const data = new FormData(event.currentTarget)
    const field = (name: CustomerField) => String(data.get(name) ?? '')

    setSending(true)
    setNotice(undefined)
    setInvalid([])
    try {
      const result = await createOrder({
        lines,
        locale,
        expectedTotal: priced.total,
        customer: { name: field('name'), phone: field('phone'), note: field('note') },
      })
      if (result.status === 'invalid') {
        setInvalid(result.fields)
        const first = result.fields[0]
        const input = first && form.current?.elements.namedItem(first)
        if (input instanceof HTMLElement) input.focus()
      } else if (result.status === 'changed') {
        setNotice('pricesChanged')
        setRefresh((count) => count + 1)
      } else {
        setOrderUrl(result.url)
        // Same tab: in-app browsers such as Instagram block pop-ups. The bag is kept either way.
        window.location.assign(result.url)
      }
    } catch {
      setNotice('failed')
    } finally {
      setSending(false)
    }
  }

  if (lines?.length === 0) {
    return (
      <div className="py-16 text-center">
        {notice === 'removed' && <p className="mb-4">{t('removed')}</p>}
        <p className="text-lg text-muted">{t('empty')}</p>
        <Link href="/shop" className="btn-primary mt-6">
          {t('browse')}
        </Link>
      </div>
    )
  }

  const noticeText = notice && (
    <p role="alert" className="mb-6 rounded-xl bg-honey/25 px-4 py-3 text-sm">
      {t(notice)}
    </p>
  )

  if (!priced) return noticeText || <p className="py-16 text-center text-muted">{t('loading')}</p>

  // Until new prices arrive, quantities follow the bag while totals stay as last confirmed.
  const quantityOf = (key: string) => {
    const [type, id, variantId] = key.split(':')
    return lines?.find(
      (line) =>
        line.type === type &&
        String(line.id) === id &&
        (line.type === 'bundle' || line.variantId === variantId),
    )?.quantity
  }
  const visibleLines = priced.lines.filter((line) => quantityOf(line.key) !== undefined)
  const upToDate =
    visibleLines.length === lines?.length &&
    visibleLines.every((line) => line.quantity === quantityOf(line.key))

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
      <div>
        {noticeText}
        <ul className="divide-y divide-line border-y border-line">
          {visibleLines.map((line) => (
            <li key={line.key} className="flex gap-4 py-5">
              <span className="block size-24 shrink-0 overflow-hidden rounded-xl ring-1 ring-line">
                {line.photo && (
                  <Image
                    src={line.photo.url}
                    alt=""
                    width={line.photo.width}
                    height={line.photo.height}
                    sizes="96px"
                    className="size-full object-cover"
                  />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-4">
                  <div>
                    <Link href={line.href} className="font-medium hover:underline">
                      {line.name}
                    </Link>
                    <p className="mt-1 text-sm text-muted">{line.detail}</p>
                    <p className="mt-1 text-sm">
                      <PriceTag price={line.price} />
                    </p>
                  </div>
                  <p className="shrink-0 font-semibold">{formatPrice(line.lineTotal, locale)}</p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <QuantityPicker
                    value={quantityOf(line.key) ?? line.quantity}
                    onChange={(quantity) => cart.setQuantity(line.key, quantity)}
                  />
                  <button
                    type="button"
                    aria-label={t('remove', { name: line.name })}
                    onClick={() => cart.remove(line.key)}
                    className="grid size-11 place-items-center rounded-full text-muted hover:bg-sand hover:text-sale"
                  >
                    <Trash2 className="size-5" aria-hidden />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-sand p-6 sm:p-8">
        <p className="flex items-baseline justify-between text-lg font-semibold" aria-live="polite">
          {t('total')}
          <span className={`text-2xl ${upToDate ? '' : 'opacity-40'}`}>
            {formatPrice(priced.total, locale)}
          </span>
        </p>
        {deliveryNote && <p className="mt-2 text-sm text-muted">{deliveryNote}</p>}

        {orderUrl && (
          <div role="status" className="mt-6 rounded-xl bg-white p-5 ring-1 ring-line">
            <h2 className="text-base">{t('sentTitle')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t('sentText')}</p>
            <div className="mt-4 flex flex-col gap-3">
              <a href={orderUrl} className="text-link self-start">
                {t('openAgain')}
              </a>
              <button type="button" onClick={cart.clear} className="btn-outline">
                {t('clear')}
              </button>
            </div>
          </div>
        )}

        <form ref={form} data-checkout onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <h2 className="text-base">{t('details')}</h2>
          <Field name="name" label={t('name')} error={invalid.includes('name') && t('nameError')}>
            {(props) => <input {...props} type="text" autoComplete="name" maxLength={80} required />}
          </Field>
          <Field name="phone" label={t('phone')} error={invalid.includes('phone') && t('phoneError')}>
            {(props) => (
              <input
                {...props}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                maxLength={40}
                required
                className={`${props.className} rtl:text-end`}
              />
            )}
          </Field>
          <Field name="note" label={t('note')}>
            {(props) => (
              <textarea {...props} rows={3} maxLength={500} placeholder={t('notePlaceholder')} />
            )}
          </Field>
          <button type="submit" disabled={sending || !upToDate} className="btn-whatsapp w-full">
            <WhatsAppIcon className="size-5" />
            {sending ? t('submitting') : t('submit')}
          </button>
        </form>
      </div>
    </div>
  )
}

function Field({
  name,
  label,
  error,
  children,
}: {
  name: CustomerField
  label: string
  error?: string | false
  children: (props: {
    id: string
    name: string
    className: string
    'aria-invalid': boolean
    'aria-describedby'?: string
  }) => React.ReactNode
}) {
  const errorId = `${name}-error`
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children({
        id: name,
        name,
        className: 'field',
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-sale">
          {error}
        </p>
      )}
    </div>
  )
}
