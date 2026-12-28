import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
import type { BagItem } from '@/lib/cart-line'
import type { BundleView, Photo, ProductView, VariantView } from '@/lib/catalog'
import type { Price } from '@/lib/pricing'

import { ItemPhoto } from './ItemPhoto'
import { PriceTag } from './PriceTag'
import { QuickAdd } from './QuickAdd'

/** What the quick view needs to let someone pick a weight. */
export interface QuickItem {
  productId: number
  href: string
  name: string
  photo?: Photo
  variants: VariantView[]
}

export interface CardItem {
  key: string
  href: string
  name: string
  photos: Photo[]
  hoverPhoto?: Photo
  price: Price
  from: boolean
  inStock: boolean
  /** One size only: the round button adds it to the bag. */
  add?: BagItem
  /** Several weights: the round button opens the quick view. */
  quick?: QuickItem
}

function productCard(product: ProductView): CardItem | undefined {
  const cheapest = product.variants.toSorted((a, b) => a.price.amount - b.price.amount)[0]
  if (!cheapest) return undefined
  const href = `/products/${product.slug}`
  const single = product.variants.length === 1
  return {
    key: `product-${product.id}`,
    href,
    name: product.name,
    photos: product.photos.slice(0, 1),
    hoverPhoto: product.photos[1],
    price: cheapest.price,
    from: !single,
    inStock: product.inStock,
    ...(single
      ? { add: { type: 'product', id: product.id, variantId: cheapest.id } }
      : {
          quick: {
            productId: product.id,
            href,
            name: product.name,
            photo: product.photos[0],
            variants: product.variants,
          },
        }),
  }
}

export const productCards = (products: ProductView[]) =>
  products.map(productCard).filter((card) => card !== undefined)

export const bundlePhotos = (bundle: BundleView) =>
  bundle.photos.length > 0
    ? bundle.photos
    : bundle.contents.map((item) => item.photo).filter((photo) => photo !== undefined)

/** The box with the most in it stands for gift boxes as a whole. */
export function giftCover(bundles: BundleView[]): Photo | undefined {
  const fullest = bundles.toSorted((a, b) => b.contents.length - a.contents.length)[0]
  return fullest && (fullest.photos[1] ?? bundlePhotos(fullest)[0])
}

export const bundleCard = (bundle: BundleView): CardItem => ({
  key: `bundle-${bundle.id}`,
  href: `/gift-boxes/${bundle.slug}`,
  name: bundle.name,
  photos: bundle.photos.length > 0 ? bundle.photos.slice(0, 1) : bundlePhotos(bundle),
  hoverPhoto: bundle.photos[1],
  price: bundle.price,
  from: false,
  inStock: bundle.inStock,
  add: { type: 'bundle', id: bundle.id },
})

export function ItemCard({ item }: { item: CardItem }) {
  const t = useTranslations()
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-mist">
      <div className="relative">
        <ItemPhoto
          photos={item.photos}
          hoverPhoto={item.hoverPhoto}
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 70vw"
        />
        {!item.inStock && (
          <span className="badge absolute start-3 top-3 bg-ink text-white">
            {t('product.outOfStock')}
          </span>
        )}
        {item.inStock && item.price.discountPercent !== undefined && (
          <span className="badge absolute start-3 top-3 bg-sale text-white">
            {t('product.off', { percent: item.price.discountPercent })}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        <h3 className="font-sans text-sm leading-snug font-medium">
          <Link href={item.href} className="after:absolute after:inset-0 after:rounded-card">
            {item.name}
          </Link>
        </h3>
        <div className="mt-auto flex min-h-11 items-center justify-between gap-2 pt-1.5">
          <PriceTag price={item.price} from={item.from} />
          {item.inStock && <QuickAdd item={item} />}
        </div>
      </div>
    </article>
  )
}

export function ItemGrid({ items }: { items: CardItem[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.key}>
          <ItemCard item={item} />
        </li>
      ))}
    </ul>
  )
}
