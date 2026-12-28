import { useLocale, useTranslations } from 'next-intl'

import { formatPrice } from '@/lib/format'
import type { Price } from '@/lib/pricing'

export function PriceTag({
  price,
  from,
  badge,
}: {
  price: Price
  from?: boolean
  badge?: boolean
}) {
  const t = useTranslations('product')
  const locale = useLocale()
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      {from && <span className="text-[0.8125rem] font-normal text-muted">{t('from')}</span>}
      {price.was === undefined ? (
        <span className="font-medium">{formatPrice(price.amount, locale)}</span>
      ) : (
        <>
          <span className="sr-only">{t('now')}</span>
          <span className="font-medium text-sale">{formatPrice(price.amount, locale)}</span>
          <span className="sr-only">{t('was')}</span>
          <s className="text-[max(0.8em,0.8125rem)] font-normal text-muted">
            {formatPrice(price.was, locale)}
          </s>
          {badge && price.discountPercent !== undefined && (
            <span className="badge self-center bg-sale text-white">
              {t('off', { percent: price.discountPercent })}
            </span>
          )}
        </>
      )}
    </span>
  )
}
