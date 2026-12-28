import { useTranslations } from 'next-intl'
import { useId } from 'react'

import type { VariantView } from '@/lib/catalog'

export function WeightPicker({
  variants,
  value,
  onChange,
}: {
  variants: VariantView[]
  value?: string
  onChange: (id: string) => void
}) {
  const t = useTranslations('product')
  const group = useId()
  const chosen = variants.find((variant) => variant.id === value)
  return (
    <fieldset>
      <legend className="mb-3 flex items-baseline gap-1.5">
        <span className="font-display text-xl">{t('weight')}:</span>
        <span className="text-muted">{chosen?.label}</span>
      </legend>
      <div className="flex flex-wrap gap-1.5">
        {variants.map((variant) => (
          <label
            key={variant.id}
            className="grid min-h-11 min-w-19 cursor-pointer place-items-center rounded-full border border-ink/30 px-5 transition-colors duration-250 hover:border-ink has-checked:border-forest-deep has-checked:bg-forest-deep has-checked:font-medium has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
          >
            <input
              type="radio"
              name={group}
              value={variant.id}
              checked={variant.id === value}
              onChange={() => onChange(variant.id)}
              className="sr-only"
            />
            <span className={variant.inStock ? '' : 'line-through opacity-60'}>
              {variant.label}
              {!variant.inStock && <span className="sr-only"> {t('outOfStock')}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** The first weight someone can buy. */
export const firstAvailable = (variants: VariantView[]) =>
  variants.find((variant) => variant.inStock) ?? variants[0]
