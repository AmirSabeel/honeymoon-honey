'use client'

import { X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { Link } from '@/i18n/navigation'
import { quickViewPanel } from '@/lib/panels'

import { AddToBag } from './AddToBag'
import type { QuickItem } from './ItemCard'
import { PriceTag } from './PriceTag'
import { firstAvailable, WeightPicker } from './WeightPicker'

/** Lets someone choose a weight without leaving the page. Product cards open it. */
export function QuickView() {
  const t = useTranslations('product')
  const nav = useTranslations('nav')
  const dialog = useRef<HTMLDialogElement>(null)
  const [item, setItem] = useState<QuickItem>()
  const [variantId, setVariantId] = useState<string>()
  const close = () => dialog.current?.close()

  useEffect(
    () =>
      quickViewPanel.onOpen((next) => {
        setItem(next)
        setVariantId(firstAvailable(next.variants)?.id)
        dialog.current?.showModal()
      }),
    [],
  )

  const variant = item?.variants.find((option) => option.id === variantId)
  const photo = variant?.photo ?? item?.photo

  return (
    <dialog
      ref={dialog}
      aria-label={item?.name}
      onClick={(event) => event.target === event.currentTarget && close()}
      className="sheet sm:max-w-[46rem]"
    >
      {item && variant && (
        <div className="relative grid max-h-[92dvh] overflow-y-auto sm:grid-cols-2">
          <button
            type="button"
            aria-label={nav('close')}
            onClick={close}
            className="icon-btn absolute end-3 top-3 z-10 bg-white"
          >
            <X className="size-5" strokeWidth={1.75} aria-hidden />
          </button>
          <div className="grid h-60 place-items-center bg-mist py-3 sm:h-auto sm:p-6">
            {photo && (
              <Image
                key={photo.url}
                src={photo.url}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 640px) 400px, 200px"
                className="fade-in h-full max-h-120 w-auto object-contain mix-blend-multiply max-sm:h-54"
              />
            )}
          </div>
          <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8 sm:pt-12">
            <h2 className="text-2xl">{item.name}</h2>
            <p className="mt-2 mb-5 text-xl" aria-live="polite">
              <PriceTag price={variant.price} badge />
            </p>
            <WeightPicker variants={item.variants} value={variantId} onChange={setVariantId} />
            <div className="mt-6">
              <AddToBag
                key={variant.id}
                item={{ type: 'product', id: item.productId, variantId: variant.id }}
                unitPrice={variant.price.amount}
                inStock={variant.inStock}
                onAdded={close}
              />
            </div>
            <Link href={item.href} onClick={close} className="text-link mt-3">
              {t('fullDetails')}
            </Link>
          </div>
        </div>
      )}
    </dialog>
  )
}
