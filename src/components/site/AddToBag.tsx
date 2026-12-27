'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { Link } from '@/i18n/navigation'
import { lineKey, type CartLine } from '@/lib/cart-line'
import { cart } from '@/lib/cart-store'

import { QuantityPicker } from './QuantityPicker'

type Item = { type: 'product'; id: number; variantId: string } | { type: 'bundle'; id: number }

export function AddToBag({ item, inStock }: { item: Item; inStock: boolean }) {
  const t = useTranslations('product')
  const [quantity, setQuantity] = useState(1)
  const [addedKey, setAddedKey] = useState<string>()
  const line: CartLine = { ...item, quantity }
  const added = addedKey === lineKey(line)

  if (!inStock) {
    return (
      <button type="button" disabled className="btn-primary">
        {t('outOfStock')}
      </button>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <QuantityPicker value={quantity} onChange={setQuantity} />
        <button
          type="button"
          onClick={() => {
            cart.add(line)
            setQuantity(1)
            setAddedKey(lineKey(line))
          }}
          className="btn-primary min-w-48 flex-1 sm:flex-none"
        >
          {t('add')}
        </button>
      </div>
      <p role="status" className="mt-4 min-h-6 text-sm">
        {added && (
          <>
            {t('added')}{' '}
            <Link href="/bag" className="text-link">
              {t('viewBag')}
            </Link>
          </>
        )}
      </p>
    </div>
  )
}
