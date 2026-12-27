import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
import type { BundleView, Photo, ProductView } from '@/lib/catalog'
import type { Price } from '@/lib/pricing'

import { ItemPhoto } from './ItemPhoto'
import { PriceTag } from './PriceTag'

export interface CardItem {
  key: string
  href: string
  name: string
  detail: string
  photos: Photo[]
  price: Price
  from: boolean
  inStock: boolean
}

function productCard(product: ProductView): CardItem | undefined {
  const cheapest = product.variants.toSorted((a, b) => a.price.amount - b.price.amount)[0]
  if (!cheapest) return undefined
  return {
    key: `product-${product.id}`,
    href: `/products/${product.slug}`,
    name: product.name,
    detail: product.variants.map((variant) => variant.label).join(' · '),
    photos: product.photos.slice(0, 1),
    price: cheapest.price,
    from: product.variants.length > 1,
    inStock: product.inStock,
  }
}

export const productCards = (products: ProductView[]) =>
  products.map(productCard).filter((card) => card !== undefined)

export const bundlePhotos = (bundle: BundleView) =>
  bundle.photos.length > 0
    ? bundle.photos
    : bundle.contents.map((item) => item.photo).filter((photo) => photo !== undefined)

export const bundleCard = (bundle: BundleView): CardItem => ({
  key: `bundle-${bundle.id}`,
  href: `/gift-boxes/${bundle.slug}`,
  name: bundle.name,
  detail: bundle.contents.map((item) => item.detail).join(' + '),
  photos: bundle.photos.length > 0 ? bundle.photos.slice(0, 1) : bundlePhotos(bundle),
  price: bundle.price,
  from: false,
  inStock: bundle.inStock,
})

export function ItemCard({ item }: { item: CardItem }) {
  const t = useTranslations('product')
  const badge = 'absolute start-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white'
  return (
    <article className="group relative">
      <div className="relative rounded-2xl ring-1 ring-line transition-shadow group-hover:shadow-md">
        <ItemPhoto photos={item.photos} sizes="(min-width: 1024px) 290px, 50vw" />
        {!item.inStock && <span className={`${badge} bg-ink`}>{t('outOfStock')}</span>}
        {item.inStock && item.price.discountPercent !== undefined && (
          <span className={`${badge} bg-sale`}>
            {t('off', { percent: item.price.discountPercent })}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-base">
        <Link href={item.href} className="after:absolute after:inset-0 after:rounded-2xl">
          {item.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-muted">{item.detail}</p>
      <p className="mt-2">
        <PriceTag price={item.price} from={item.from} />
      </p>
    </article>
  )
}

export function ItemGrid({ items }: { items: CardItem[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.key}>
          <ItemCard item={item} />
        </li>
      ))}
    </ul>
  )
}
