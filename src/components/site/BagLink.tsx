'use client'

import { ShoppingBag } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
import { useCartLines } from '@/lib/cart-store'

export function BagLink() {
  const t = useTranslations('nav')
  const count = (useCartLines() ?? []).reduce((sum, line) => sum + line.quantity, 0)
  return (
    <Link
      href="/bag"
      aria-label={count > 0 ? t('bagCount', { count }) : t('bag')}
      className="relative grid size-11 place-items-center rounded-full hover:bg-sand"
    >
      <ShoppingBag className="size-5" aria-hidden />
      {count > 0 && (
        <span className="absolute end-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-honey px-1 text-xs font-semibold">
          {count}
        </span>
      )}
    </Link>
  )
}
