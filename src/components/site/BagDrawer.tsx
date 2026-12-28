'use client'

import { X } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'

import { Link } from '@/i18n/navigation'
import { formatPrice } from '@/lib/format'
import { bagPanel } from '@/lib/panels'
import { usePricedCart } from '@/lib/use-priced-cart'

import { BagLines } from './BagLines'

export function BagDrawer({ deliveryNote }: { deliveryNote?: string | null }) {
  const t = useTranslations('bag')
  const nav = useTranslations('nav')
  const locale = useLocale()
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const { lines, priced, visibleLines, quantityOf, upToDate, problem } = usePricedCart(open)
  const close = () => dialog.current?.close()
  const empty = lines?.length === 0
  const count = lines?.reduce((sum, line) => sum + line.quantity, 0) ?? 0

  useEffect(
    () =>
      bagPanel.onOpen(() => {
        if (dialog.current?.open) return
        dialog.current?.showModal()
        setOpen(true)
      }),
    [],
  )

  return (
    <dialog
      ref={dialog}
      aria-label={t('title')}
      onClose={() => setOpen(false)}
      onClick={(event) => event.target === event.currentTarget && close()}
      className="drawer start-auto end-0 w-[28rem] max-w-[94vw] [--from:100%] rtl:[--from:-100%]"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="card-title">
            {t('title')}
            {count > 0 && (
              <span className="ms-2.5 font-sans text-[0.9375rem] text-muted">
                {t('items', { count })}
              </span>
            )}
          </h2>
          <button
            type="button"
            aria-label={nav('close')}
            onClick={close}
            className="icon-btn -me-2.5"
          >
            <X className="size-6" strokeWidth={1.5} aria-hidden />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-6">
          {problem && (
            <p role="alert" className="mt-5 rounded-2xl bg-honey/25 px-4 py-3 text-sm">
              {t(problem)}
            </p>
          )}
          {empty && <p className="py-16 text-center text-muted">{t('empty')}</p>}
          {!empty && !priced && !problem && (
            <p className="py-16 text-center text-muted">{t('loading')}</p>
          )}
          {!empty && <BagLines lines={visibleLines} quantityOf={quantityOf} onNavigate={close} />}
        </div>

        <div className="border-t border-line px-6 py-5">
          {!empty && priced && (
            <>
              <p className="flex items-baseline justify-between" aria-live="polite">
                {t('total')}
                <span className={`text-xl font-medium ${upToDate ? '' : 'opacity-40'}`}>
                  {formatPrice(priced.total, locale)}
                </span>
              </p>
              {deliveryNote && <p className="mt-1 text-sm text-muted">{deliveryNote}</p>}
            </>
          )}
          <Link href={empty ? '/shop' : '/bag'} onClick={close} className="btn-primary mt-4 w-full">
            {empty ? t('browse') : t('checkout')}
          </Link>
          <button type="button" onClick={close} className="btn mt-1 w-full hover:underline">
            {t('keepShopping')}
          </button>
        </div>
      </div>
    </dialog>
  )
}
