import 'server-only'

import config from '@payload-config'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

import type { Locale } from '@/i18n/routing'
import type { Bundle, Category, Homepage, Media, Product, SiteSetting } from '@/payload-types'

import { formatPrice, formatWeight } from './format'
import { isOfferActive, resolvePrice, type Price } from './pricing'
import { searchable, type SearchItem } from './search'
import { isAvailable, unitKey, type StockUnit } from './stock'

export interface Photo {
  id: number
  url: string
  alt: string
  width: number
  height: number
}

export interface VariantView {
  id: string
  grams: number
  label: string
  price: Price
  photo?: Photo
  inStock: boolean
}

export interface ProductView {
  id: number
  slug: string
  name: string
  description: string
  category?: { slug: string; name: string }
  photos: Photo[]
  variants: VariantView[]
  inStock: boolean
}

/** The reading parts of a product page. Kept apart so product cards stay small. */
export interface ProductStory {
  origin: string
  howToEnjoy: string
  highlights: { title: string; photo?: Photo; items: { id: string; title: string; text: string }[] }
  about: {
    sections: { id: string; title: string; text: string }[]
    points: { id: string; text: string }[]
  }
}

export interface BundleView {
  id: number
  slug: string
  name: string
  description: string
  photos: Photo[]
  contents: { slug: string; name: string; quantity: number; detail: string; photo?: Photo }[]
  price: Price
  /** The jars in one box. */
  units: StockUnit[]
  inStock: boolean
}

export interface CategoryView {
  id: number
  slug: string
  name: string
  description: string
  photo?: Photo
}

export type SettingsView = SiteSetting
export type HomepageView = Homepage

const client = () => getPayload({ config })

export function toPhoto(media: Media | number | null | undefined): Photo | undefined {
  if (!media || typeof media !== 'object' || !media.url || !media.width || !media.height) {
    return undefined
  }
  return { id: media.id, url: media.url, alt: media.alt, width: media.width, height: media.height }
}

/** An empty line starts a new paragraph. */
export const paragraphs = (text: string) => text.split(/\n\s*\n/).filter((part) => part.trim())

export const toPhotos = (media: (Media | number)[] | null | undefined) =>
  (media ?? []).map(toPhoto).filter((photo) => photo !== undefined)

function toProductView(doc: Product, offerActive: boolean, locale: Locale): ProductView {
  const variants = doc.variants
    .map((variant): VariantView => ({
      id: variant.id!,
      grams: variant.grams,
      label: formatWeight(variant.grams, locale),
      price: resolvePrice(variant, offerActive),
      photo: toPhoto(variant.photo),
      inStock: Boolean(doc.inStock && isAvailable(variant)),
    }))
    .sort((a, b) => a.grams - b.grams)

  return {
    id: doc.id,
    slug: doc.slug,
    name: doc.name,
    description: doc.description ?? '',
    category:
      typeof doc.category === 'object'
        ? { slug: doc.category.slug, name: doc.category.name }
        : undefined,
    photos: toPhotos(doc.photos),
    variants,
    inStock: variants.some((variant) => variant.inStock),
  }
}

function toBundleView(doc: Bundle, offerActive: boolean, locale: Locale): BundleView {
  const contents = doc.items.flatMap((item) => {
    if (typeof item.product !== 'object') return []
    const weight = formatWeight(item.grams, locale)
    return {
      slug: item.product.slug,
      name: item.product.name,
      quantity: item.quantity,
      detail: item.quantity > 1 ? `${item.quantity} x ${weight}` : weight,
      photo: toPhotos(item.product.photos)[0],
    }
  })
  const allAvailable = doc.items.every(
    ({ product, grams, quantity }) =>
      typeof product === 'object' &&
      product.inStock &&
      product.variants.some((variant) => variant.grams === grams && isAvailable(variant, quantity)),
  )

  return {
    id: doc.id,
    slug: doc.slug,
    name: doc.name,
    description: doc.description ?? '',
    photos: toPhotos(doc.photos),
    contents,
    price: resolvePrice(doc, offerActive),
    units: doc.items.map(({ product, grams, quantity }) => ({
      product: typeof product === 'object' ? product.id : product,
      grams,
      quantity,
    })),
    inStock: Boolean(doc.inStock && allAvailable),
  }
}

export function toCategoryView(doc: Category): CategoryView {
  return {
    id: doc.id,
    slug: doc.slug,
    name: doc.name,
    description: doc.description ?? '',
    photo: toPhoto(doc.image),
  }
}

export const getSettings = cache(async (locale: Locale): Promise<SettingsView> => {
  const payload = await client()
  return payload.findGlobal({ slug: 'site-settings', locale })
})

export const getHomepage = cache(async (locale: Locale): Promise<HomepageView> => {
  const payload = await client()
  return payload.findGlobal({ slug: 'homepage', locale, depth: 2 })
})

export const getCategories = cache(async (locale: Locale): Promise<CategoryView[]> => {
  const payload = await client()
  const { docs } = await payload.find({
    collection: 'categories',
    locale,
    depth: 1,
    pagination: false,
    sort: '_order',
  })
  return docs.map(toCategoryView)
})

const offerIsActive = async (locale: Locale) => isOfferActive((await getHomepage(locale)).offer)

export async function findProducts(locale: Locale, where?: Where): Promise<ProductView[]> {
  const payload = await client()
  const [{ docs }, offerActive] = await Promise.all([
    payload.find({
      collection: 'products',
      locale,
      where,
      depth: 1,
      pagination: false,
      sort: '_order',
    }),
    offerIsActive(locale),
  ])
  return docs.map((doc) => toProductView(doc, offerActive, locale))
}

export async function findBundles(locale: Locale, where?: Where): Promise<BundleView[]> {
  const payload = await client()
  const [{ docs }, offerActive] = await Promise.all([
    payload.find({
      collection: 'bundles',
      locale,
      where,
      depth: 2,
      pagination: false,
      sort: '_order',
    }),
    offerIsActive(locale),
  ])
  return docs.map((doc) => toBundleView(doc, offerActive, locale))
}

/** Current counts by product and weight. Weights that are not counted are left out. */
export async function getStockLevels(productIds: number[]): Promise<Map<string, number>> {
  const levels = new Map<string, number>()
  if (productIds.length === 0) return levels
  const payload = await client()
  const { docs } = await payload.find({
    collection: 'products',
    where: { id: { in: productIds } },
    select: { variants: true },
    depth: 0,
    pagination: false,
  })
  for (const { id, variants } of docs) {
    for (const { grams, stock } of variants) {
      if (typeof stock === 'number') levels.set(unitKey({ product: id, grams }), stock)
    }
  }
  return levels
}

export const getProduct = cache(
  async (locale: Locale, slug: string) =>
    (await findProducts(locale, { slug: { equals: slug } }))[0],
)

export const getProductStory = cache(
  async (locale: Locale, slug: string): Promise<ProductStory | undefined> => {
    const payload = await client()
    const { docs } = await payload.find({
      collection: 'products',
      locale,
      where: { slug: { equals: slug } },
      select: { origin: true, howToEnjoy: true, highlights: true, about: true },
      depth: 1,
      limit: 1,
    })
    const doc = docs[0]
    if (!doc) return undefined
    return {
      origin: doc.origin ?? '',
      howToEnjoy: doc.howToEnjoy ?? '',
      highlights: {
        title: doc.highlights?.title ?? '',
        photo: toPhoto(doc.highlights?.image),
        items: (doc.highlights?.items ?? []).map((item) => ({ ...item, id: item.id! })),
      },
      about: {
        sections: (doc.about?.sections ?? []).map((item) => ({ ...item, id: item.id! })),
        points: (doc.about?.points ?? []).map((item) => ({ ...item, id: item.id! })),
      },
    }
  },
)

export const getBundle = cache(
  async (locale: Locale, slug: string) =>
    (await findBundles(locale, { slug: { equals: slug } }))[0],
)

export async function getBestSellers(locale: Locale): Promise<ProductView[]> {
  const chosen = (await getHomepage(locale)).bestSellers?.products ?? []
  if (chosen.length === 0) return findProducts(locale, { featured: { equals: true } })

  const ids = chosen.map((product) => (typeof product === 'object' ? product.id : product))
  const products = await findProducts(locale, { id: { in: ids } })
  return products.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
}

/** Everything the search box can find. It matches both languages, so "sidr" also works in Arabic. */
export async function getSearchItems(locale: Locale, giftBoxes: string): Promise<SearchItem[]> {
  const other: Locale = locale === 'ar' ? 'en' : 'ar'
  const [products, bundles, otherProducts, otherBundles] = await Promise.all([
    findProducts(locale),
    findBundles(locale),
    findProducts(other),
    findBundles(other),
  ])
  const translated = new Map(
    [...otherProducts, ...otherBundles].map((item) => [
      item.slug,
      `${item.name} ${'category' in item ? (item.category?.name ?? '') : ''}`,
    ]),
  )
  const toItem = (
    item: ProductView | BundleView,
    path: string,
    group: string,
    price: number | undefined,
  ): SearchItem => ({
    href: `${path}/${item.slug}`,
    name: item.name,
    detail: [group, price !== undefined && formatPrice(price, locale)].filter(Boolean).join(' · '),
    photo: item.photos[0],
    words: searchable(`${item.name} ${group} ${translated.get(item.slug) ?? ''}`),
  })
  return [
    ...products.map((product) =>
      toItem(
        product,
        '/products',
        product.category?.name ?? '',
        Math.min(...product.variants.map((variant) => variant.price.amount)),
      ),
    ),
    ...bundles.map((bundle) => toItem(bundle, '/gift-boxes', giftBoxes, bundle.price.amount)),
  ]
}

export const getPages = cache(async (locale: Locale) => {
  const payload = await client()
  const { docs } = await payload.find({
    collection: 'pages',
    locale,
    pagination: false,
    sort: '_order',
  })
  return docs
})
