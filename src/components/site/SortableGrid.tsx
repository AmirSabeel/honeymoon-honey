'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'

import { ItemGrid, type CardItem } from './ItemCard'

type Sort = 'default' | 'low' | 'high'

export function SortableGrid({ items }: { items: CardItem[] }) {
  const t = useTranslations('shop')
  const [sort, setSort] = useState<Sort>('default')

  if (items.length === 0) return <p className="py-16 text-center text-muted">{t('empty')}</p>

  const direction = sort === 'low' ? 1 : -1
  const sorted =
    sort === 'default'
      ? items
      : items.toSorted((a, b) => direction * (a.price.amount - b.price.amount))

  return (
    <>
      <div className="mt-4 mb-4 flex items-center justify-between gap-4 lg:mt-6">
        <p className="text-muted">{t('count', { count: items.length })}</p>
        <label className="flex items-center gap-2">
          <span className="text-muted max-sm:sr-only">{t('sort')}</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
            className="h-11 border-0 bg-transparent text-ink underline-offset-4 hover:underline"
          >
            <option value="default">{t('sortDefault')}</option>
            <option value="low">{t('sortLow')}</option>
            <option value="high">{t('sortHigh')}</option>
          </select>
        </label>
      </div>
      <ItemGrid items={sorted} />
    </>
  )
}
