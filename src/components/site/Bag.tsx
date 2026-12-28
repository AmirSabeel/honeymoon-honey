'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useRef, useState, type FormEvent } from 'react'

import { createOrder } from '@/app/(site)/actions'
import { Link } from '@/i18n/navigation'
import { cart } from '@/lib/cart-store'
import { formatPrice } from '@/lib/format'
import type { CustomerField } from '@/lib/order'
import { usePricedCart } from '@/lib/use-priced-cart'

import { BagLines } from './BagLines'
import { WhatsAppIcon } from './icons'

export function Bag({ deliveryNote }: { deliveryNote?: string | null }) {
  const t = useTranslations('bag')
  const locale = useLocale()
  const { lines, priced, visibleLines, quantityOf, upToDate, problem, clearProblem, reprice } =
    usePricedCart()
  const [orderNotice, setOrderNotice] = useState<'pricesChanged' | 'failed'>()
  const [invalid, setInvalid] = useState<CustomerField[]>([])
  const [sending, setSending] = useState(false)
  const [orderUrl, setOrderUrl] = useState<string>()
  const form = useRef<HTMLFormElement>(null)

  const notice = orderNotice ?? problem

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!lines || !priced) return
    const data = new FormData(event.currentTarget)
    const field = (name: CustomerField) => String(data.get(name) ?? '')

    setSending(true)
    setOrderNotice(undefined)
    clearProblem()
    setInvalid([])
    try {
      const result = await createOrder({
        lines,
        locale,
        expectedTotal: priced.total,
        customer: { name: field('name'), phone: field('phone'), email: field('email'), note: field('note') },
      })
      if (result.status === 'invalid') {
        setInvalid(result.fields)
        const first = result.fields[0]
        const input = first && form.current?.elements.namedItem(first)
        if (input instanceof HTMLElement) input.focus()
      } else if (result.status === 'changed') {
        setOrderNotice('pricesChanged')
        reprice()
      } else {
        setOrderUrl(result.url)
        // Same tab: in-app browsers such as Instagram block pop-ups. The bag is kept either way.
        window.location.assign(result.url)
      }
    } catch {
      setOrderNotice('failed')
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
    <p role="alert" className="mb-6 rounded-2xl bg-honey/25 px-4 py-3 text-sm">
      {t(notice)}
    </p>
  )

  if (!priced) return noticeText || <p className="py-16 text-center text-muted">{t('loading')}</p>

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
      <div>
        {noticeText}
        <div className="border-b border-line">
          <BagLines lines={visibleLines} quantityOf={quantityOf} />
        </div>
      </div>

      <div className="rounded-card bg-mist p-5 sm:p-7 lg:sticky lg:top-20">
        <h2 className="card-title">{t('summary')}</h2>
        <p
          className="mt-4 flex items-baseline justify-between border-t border-ink/10 pt-4 text-lg"
          aria-live="polite"
        >
          {t('total')}
          <span className={`text-2xl font-medium ${upToDate ? '' : 'opacity-40'}`}>
            {formatPrice(priced.total, locale)}
          </span>
        </p>
        {deliveryNote && <p className="mt-2 text-sm text-muted">{deliveryNote}</p>}

        {orderUrl && (
          <div role="status" className="mt-6 rounded-2xl bg-white p-5">
            <h2 className="text-xl">{t('sentTitle')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t('sentText')}</p>
            <div className="mt-4 flex flex-col gap-3">
              <a href={orderUrl} className="text-link self-start">
                {t('openAgain')}
              </a>
              <Link href="/track" className="text-link self-start">
                {t('track')}
              </Link>
              <button type="button" onClick={cart.clear} className="btn-outline">
                {t('clear')}
              </button>
            </div>
          </div>
        )}

        <form
          ref={form}
          data-checkout
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-5"
        >
          <h2 className="card-title">{t('details')}</h2>
          <Field name="name" label={t('name')} error={invalid.includes('name') && t('nameError')}>
            {(props) => (
              <input {...props} type="text" autoComplete="name" maxLength={80} required />
            )}
          </Field>
          <Field
            name="phone"
            label={t('phone')}
            error={invalid.includes('phone') && t('phoneError')}
          >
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
          <Field
            name="email"
            label={t('email')}
            error={invalid.includes('email') && t('emailError')}
          >
            {(props) => (
              <input
                {...props}
                type="email"
                autoComplete="email"
                dir="ltr"
                maxLength={200}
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
          <p className="text-center text-sm text-muted">{t('whatsappNote')}</p>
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
