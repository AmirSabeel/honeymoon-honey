'use client'

import { Minus, Plus } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { MAX_QUANTITY } from '@/lib/cart-line'

export function QuantityPicker({
  value,
  onChange,
}: {
  value: number
  onChange: (value: number) => void
}) {
  const t = useTranslations('product')
  return (
    <div
      role="group"
      aria-label={t('quantity')}
      className="inline-flex min-h-12 shrink-0 items-center rounded-full border border-line bg-white"
    >
      <button
        type="button"
        aria-label={t('decrease')}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className="icon-btn"
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <output className="w-6 text-center font-medium tabular-nums">{value}</output>
      <button
        type="button"
        aria-label={t('increase')}
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
        className="icon-btn"
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  )
}
