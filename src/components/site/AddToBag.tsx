'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'

import type { BagItem } from '@/lib/cart-line'
import { cart } from '@/lib/cart-store'
import { formatPrice } from '@/lib/format'
import { bagPanel } from '@/lib/panels'

import { QuantityPicker } from './QuantityPicker'

/**
 * Quantity and buy button. With `stick`, phones keep it at the bottom of the screen and the footer
 * leaves room for it.
 */
export function AddToBag({
  item,
  unitPrice,
  inStock,
  stick,
  onAdded,
}: {
  item: BagItem
  unitPrice: number
  inStock: boolean
  stick?: boolean
  onAdded?: () => void
}) {
  const t = useTranslations('product')
  const locale = useLocale()
  const [quantity, setQuantity] = useState(1)

  return (
    <div
      data-buy-bar={stick || undefined}
      className={`flex gap-2 ${
        stick
          ? 'max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:border-t max-lg:border-line max-lg:bg-white max-lg:px-4 max-lg:pt-3 max-lg:pb-[max(0.75rem,env(safe-area-inset-bottom))]'
          : ''
      }`}
    >
      {inStock && <QuantityPicker value={quantity} onChange={setQuantity} />}
      <button
        type="button"
        disabled={!inStock}
        onClick={() => {
          cart.add({ ...item, quantity })
          setQuantity(1)
          onAdded?.()
          bagPanel.open()
        }}
        className="btn-primary min-w-0 flex-1 px-3 whitespace-nowrap"
      >
        {inStock ? t('add') : t('outOfStock')}
        {inStock && (
          <span className="flex items-center gap-2.5 max-[23rem]:hidden">
            <span aria-hidden className="h-4 w-px bg-current opacity-30" />
            {formatPrice(unitPrice * quantity, locale)}
          </span>
        )}
      </button>
    </div>
  )
}
