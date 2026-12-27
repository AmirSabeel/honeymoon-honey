import 'server-only'

import config from '@payload-config'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

import type { Locale } from '@/i18n/routing'
import type { Bundle, Category, Homepage, Media, Product, SiteSetting } from '@/payload-types'

import { formatWeight } from './format'
import { isOfferActive, resolvePrice, type Price } from './pricing'

export interface Photo {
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

export interface BundleView {
  id: number
  slug: string
  name: string
  description: string
  photos: Photo[]
  contents: { slug: string; name: string; detail: string; photo?: Photo }[]
  price: Price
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
  return { url: media.url, alt: media.alt, width: media.width, height: media.height }
}

const toPhotos = (media: (Media | number)[] | null | undefined) =>
  (media ?? []).map(toPhoto).filter((photo) => photo !== undefined)

function toProductView(doc: Product, offerActive: boolean, locale: Locale): ProductView {
  const variants = doc.variants
    .map(
      (variant): VariantView => ({
        id: variant.id!,
        grams: variant.grams,
        label: formatWeight(variant.grams, locale),
        price: resolvePrice(variant, offerActive),
        photo: toPhoto(variant.photo),
        inStock: Boolean(doc.inStock && variant.inStock),
      }),
    )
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
      detail: item.quantity > 1 ? `${item.quantity} x ${weight}` : weight,
      photo: toPhotos(item.product.photos)[0],
    }
  })
  const allAvailable = doc.items.every(
    ({ product, grams }) =>
      typeof product === 'object' &&
      product.inStock &&
      product.variants.some((variant) => variant.grams === grams && variant.inStock),
  )

  return {
    id: doc.id,
    slug: doc.slug,
    name: doc.name,
    description: doc.description ?? '',
    photos: toPhotos(doc.photos),
    contents,
    price: resolvePrice(doc, offerActive),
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

export const getProduct = cache(
  async (locale: Locale, slug: string) =>
    (await findProducts(locale, { slug: { equals: slug } }))[0],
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

export async function searchCatalog(locale: Locale, query: string) {
  // Match both languages, so "sidr" also works on the Arabic site.
  const where: Where = {
    or: ['name.en', 'name.ar', 'description.en', 'description.ar'].map((field) => ({
      [field]: { like: query },
    })),
  }
  const [products, bundles] = await Promise.all([
    findProducts(locale, where),
    findBundles(locale, where),
  ])
  return { products, bundles }
}
