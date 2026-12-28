'use client'

import { ShoppingBag } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { Link, usePathname } from '@/i18n/navigation'
import { useCartLines } from '@/lib/cart-store'
import { bagPanel } from '@/lib/panels'

export function BagLink() {
  const t = useTranslations('nav')
  const onBagPage = usePathname() === '/bag'
  const count = (useCartLines() ?? []).reduce((sum, line) => sum + line.quantity, 0)
  return (
    <Link
      href="/bag"
      aria-label={count > 0 ? t('bagCount', { count }) : t('bag')}
      onClick={(event) => {
        // Opening in a new tab still goes to the full bag page.
        if (onBagPage || event.metaKey || event.ctrlKey || event.shiftKey) return
        event.preventDefault()
        bagPanel.open()
      }}
      className="icon-btn relative"
    >
      <ShoppingBag className="size-5" strokeWidth={1.75} aria-hidden />
      {count > 0 && (
        <span className="absolute end-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-honey px-1 text-xs font-semibold text-ink tabular-nums">
          {count}
        </span>
      )}
    </Link>
  )
}
