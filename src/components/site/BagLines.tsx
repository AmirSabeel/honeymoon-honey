'use client'

import { X } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'

import { Link } from '@/i18n/navigation'
import type { PricedLine } from '@/lib/cart'
import { cart } from '@/lib/cart-store'
import { formatPrice } from '@/lib/format'

import { QuantityPicker } from './QuantityPicker'

export function BagLines({
  lines,
  quantityOf,
  onNavigate,
}: {
  lines: PricedLine[]
  quantityOf: (key: string) => number | undefined
  onNavigate?: () => void
}) {
  const t = useTranslations('bag')
  const product = useTranslations('product')
  const locale = useLocale()
  return (
    <ul className="divide-y divide-line">
      {lines.map((line) => (
        <li key={line.key} className="flex gap-4 py-5">
          <span className="block aspect-[4/5] w-24 max-[22rem]:w-18 shrink-0 self-start overflow-hidden rounded-2xl bg-mist">
            {line.photo && (
              <Image
                src={line.photo.url}
                alt=""
                width={line.photo.width}
                height={line.photo.height}
                sizes="96px"
                className="size-full object-cover mix-blend-multiply"
              />
            )}
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Link
                  href={line.href}
                  onClick={onNavigate}
                  className="leading-snug font-medium underline-offset-4 hover:underline"
                >
                  {line.name}
                </Link>
                <p className="mt-1 text-sm text-muted">{line.detail}</p>
              </div>
              <button
                type="button"
                aria-label={t('remove', { name: line.name })}
                onClick={() => cart.remove(line.key)}
                className="icon-btn -me-3 -mt-2 text-muted hover:text-ink"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
              <QuantityPicker
                value={quantityOf(line.key) ?? line.quantity}
                onChange={(quantity) => cart.setQuantity(line.key, quantity)}
              />
              <p className="flex flex-col items-end">
                {line.price.was !== undefined && (
                  <s className="text-sm text-muted">
                    <span className="sr-only">{product('was')} </span>
                    {formatPrice(line.price.was * line.quantity, locale)}
                  </s>
                )}
                <span className="font-medium">{formatPrice(line.lineTotal, locale)}</span>
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
