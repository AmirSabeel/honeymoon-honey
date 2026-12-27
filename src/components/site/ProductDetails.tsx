'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'

import type { Photo, ProductView } from '@/lib/catalog'

import { AddToBag } from './AddToBag'
import { ItemPhoto } from './ItemPhoto'
import { PriceTag } from './PriceTag'

export function ProductDetails({ product }: { product: ProductView }) {
  const t = useTranslations('product')
  const firstAvailable = product.variants.find((variant) => variant.inStock) ?? product.variants[0]
  const [variantId, setVariantId] = useState(firstAvailable?.id)
  const [chosenPhoto, setChosenPhoto] = useState<Photo>()

  const variant = product.variants.find((item) => item.id === variantId)
  const photo = chosenPhoto ?? variant?.photo ?? product.photos[0]
  const gallery = [
    ...product.photos,
    ...product.variants.flatMap((item) => item.photo ?? []),
  ].filter((item, index, all) => all.findIndex((other) => other.url === item.url) === index)

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
      <div>
        <div className="rounded-2xl ring-1 ring-line">
          <ItemPhoto
            photos={photo ? [photo] : []}
            sizes="(min-width: 1024px) 600px, 100vw"
            priority
          />
        </div>
        {gallery.length > 1 && (
          <ul className="mt-4 flex flex-wrap gap-3">
            {gallery.map((item, index) => (
              <li key={item.url}>
                <button
                  type="button"
                  aria-label={t('photo', { number: index + 1 })}
                  aria-pressed={item.url === photo?.url}
                  onClick={() => setChosenPhoto(item)}
                  className="block size-20 overflow-hidden rounded-xl border border-line aria-pressed:border-2 aria-pressed:border-ink"
                >
                  <Image
                    src={item.url}
                    alt=""
                    width={item.width}
                    height={item.height}
                    sizes="80px"
                    className="size-full object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h1 className="text-3xl sm:text-4xl">{product.name}</h1>
        {variant && (
          <p className="mt-4 text-2xl" aria-live="polite">
            <PriceTag price={variant.price} />
          </p>
        )}
        <fieldset className="mt-7">
          <legend className="text-sm font-medium">{t('weight')}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.variants.map((item) => (
              <label
                key={item.id}
                className="grid h-11 min-w-20 cursor-pointer place-items-center rounded-full border border-ink/25 px-4 text-sm font-medium hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-amber"
              >
                <input
                  type="radio"
                  name="weight"
                  value={item.id}
                  checked={item.id === variantId}
                  onChange={() => {
                    setVariantId(item.id)
                    setChosenPhoto(undefined)
                  }}
                  className="sr-only"
                />
                <span className={item.inStock ? '' : 'line-through opacity-60'}>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {variant && (
          <div className="mt-7">
            <AddToBag
              key={variant.id}
              item={{ type: 'product', id: product.id, variantId: variant.id }}
              inStock={variant.inStock}
            />
          </div>
        )}
        <p className="mt-6 max-w-prose border-t border-line pt-6 leading-loose whitespace-pre-line text-muted">
          {product.description}
        </p>
      </div>
    </div>
  )
}
