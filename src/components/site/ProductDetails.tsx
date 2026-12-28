'use client'

import { useState } from 'react'

import type { Photo, ProductView } from '@/lib/catalog'

import { AddToBag } from './AddToBag'
import { Gallery } from './Gallery'
import { InfoPanels, type Panel } from './InfoPanels'
import { OrderNote } from './OrderNote'
import { PriceTag } from './PriceTag'
import { firstAvailable, WeightPicker } from './WeightPicker'

export function ProductDetails({
  product,
  detailPhoto,
  panels,
}: {
  product: ProductView
  /** The honey close up, shown last in the gallery. */
  detailPhoto?: Photo
  panels: Panel[]
}) {
  const [variantId, setVariantId] = useState(firstAvailable(product.variants)?.id)

  const variant = product.variants.find((item) => item.id === variantId)
  // The jar in the chosen weight takes the place of the general one.
  const photos = [
    ...(variant?.photo ? [variant.photo, ...product.photos.slice(1)] : product.photos),
    ...(detailPhoto ? [detailPhoto] : []),
  ]

  // The first paragraph describes the honey. The storage and safety notes after it are in a panel.
  const [lead] = product.description.split(/\n\s*\n/)

  return (
    <div className="product-layout">
      <div className="lg:sticky lg:top-25 lg:self-start">
        <Gallery key={variantId} photos={photos} />
      </div>

      <div className="pt-7 lg:pt-2">
        <h1 className="page-title">{product.name}</h1>
        {variant && (
          <p className="mt-3 text-xl" aria-live="polite">
            <PriceTag price={variant.price} badge />
          </p>
        )}
        <p className="mt-4 text-muted">{lead}</p>

        <div className="mt-7 mb-6">
          <WeightPicker variants={product.variants} value={variantId} onChange={setVariantId} />
        </div>

        {variant && (
          <AddToBag
            key={variant.id}
            item={{ type: 'product', id: product.id, variantId: variant.id }}
            unitPrice={variant.price.amount}
            inStock={variant.inStock}
            stick
          />
        )}
        <OrderNote />
        <InfoPanels panels={panels} />
      </div>
    </div>
  )
}
