'use client'

import { ShoppingBag } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { cart } from '@/lib/cart-store'
import { bagPanel, quickViewPanel } from '@/lib/panels'

import type { CardItem } from './ItemCard'

/** The round button on a card. Items in several weights open the quick view first. */
export function QuickAdd({ item: { add, quick, name } }: { item: CardItem }) {
  const t = useTranslations('product')
  return (
    <button
      type="button"
      aria-label={quick ? t('chooseWeight', { name }) : t('addItem', { name })}
      aria-haspopup={quick ? 'dialog' : undefined}
      onClick={() => {
        if (quick) quickViewPanel.open(quick)
        if (!add) return
        cart.add({ ...add, quantity: 1 })
        bagPanel.open()
      }}
      className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-forest-deep text-white transition-colors duration-350 ease-out-soft hover:bg-honey hover:text-ink pointer-fine:group-hover:bg-honey pointer-fine:group-hover:text-ink"
    >
      <ShoppingBag className="size-4.5" strokeWidth={1.75} aria-hidden />
    </button>
  )
}
