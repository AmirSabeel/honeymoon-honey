import { useLocale, useTranslations } from 'next-intl'

import { formatPrice } from '@/lib/format'
import type { Price } from '@/lib/pricing'

export function PriceTag({ price, from }: { price: Price; from?: boolean }) {
  const t = useTranslations('product')
  const locale = useLocale()
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      {from && <span className="text-sm font-normal text-muted">{t('from')}</span>}
      {price.was === undefined ? (
        <span className="font-semibold">{formatPrice(price.amount, locale)}</span>
      ) : (
        <>
          <span className="sr-only">{t('now')}</span>
          <span className="font-semibold text-sale">{formatPrice(price.amount, locale)}</span>
          <span className="sr-only">{t('was')}</span>
          <s className="text-sm font-normal text-muted">{formatPrice(price.was, locale)}</s>
        </>
      )}
    </span>
  )
}
