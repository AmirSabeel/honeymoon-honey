import path from 'node:path'

import config from '@payload-config'
import { getPayload } from 'payload'

import * as content from './content'
import type { Localized, PhotoKey } from './content'
import { addProductDetails } from './details'
import { pick, withRowIds } from './localize'
import { addSamplePages } from './pages'

const DEMO = process.env.SEED_DEMO === 'true'
const DEMO_OFFER_DAYS = 14
const FEATURED_COUNT = 4
const IMAGES_DIR = path.resolve(process.cwd(), 'seed/images')
const context = { skipRevalidate: true }

const payload = await getPayload({ config })

const { totalDocs } = await payload.count({ collection: 'products' })
if (totalDocs > 0) {
  payload.logger.error('The database already has products. Seeding only runs on an empty catalog.')
  process.exit(1)
}

type CollectionSlug = 'products' | 'categories' | 'bundles'

async function createLocalized(
  collection: CollectionSlug,
  data: Record<string, unknown> & { name: Localized; description: Localized },
): Promise<number> {
  const doc = await payload.create({
    collection,
    data: pick(data, 'en') as never,
    locale: 'en',
    context,
  })
  await payload.update({
    collection,
    id: doc.id,
    data: { name: data.name.ar, description: data.description.ar },
    locale: 'ar',
    context,
  })
  return doc.id
}

async function updateGlobalLocalized(slug: 'homepage' | 'site-settings', data: object) {
  const saved = await payload.updateGlobal({
    slug,
    data: pick(data, 'en') as never,
    locale: 'en',
    depth: 0,
    context,
  })
  await payload.updateGlobal({
    slug,
    data: withRowIds(pick(data, 'ar'), saved) as never,
    locale: 'ar',
    depth: 0,
    context,
  })
}

const photoIds = {} as Record<PhotoKey, number>
for (const [key, photo] of Object.entries(content.photos) as [
  PhotoKey,
  (typeof content.photos)[PhotoKey],
][]) {
  const doc = await payload.create({
    collection: 'media',
    data: { alt: photo.alt.en },
    filePath: path.join(IMAGES_DIR, photo.file),
    locale: 'en',
    context,
  })
  await payload.update({
    collection: 'media',
    id: doc.id,
    data: { alt: photo.alt.ar },
    locale: 'ar',
    context,
  })
  photoIds[key] = doc.id
}

const categoryIds: Record<string, number> = {}
for (const { image, ...category } of content.categories) {
  categoryIds[category.slug] = await createLocalized('categories', {
    ...category,
    image: photoIds[image],
  })
}

const productIds: Record<string, number> = {}
for (const [index, { photo, category, variants, ...product }] of content.products.entries()) {
  productIds[product.slug] = await createLocalized('products', {
    ...product,
    category: categoryIds[category],
    photos: [photoIds[photo]],
    featured: index < FEATURED_COUNT,
    inStock: true,
    variants: variants.map((variant) => ({
      grams: variant.grams,
      price: variant.price,
      salePrice: DEMO && 'demoSale' in variant ? variant.demoSale : null,
      inStock: true,
    })),
  })
}

await addProductDetails(payload)

for (const { demo, items, ...bundle } of content.bundles) {
  if (demo && !DEMO) continue
  await createLocalized('bundles', {
    ...bundle,
    inStock: true,
    items: items.map((item) => ({ ...item, product: productIds[item.product] })),
  })
}

await updateGlobalLocalized('site-settings', {
  ...content.settings,
  ...(DEMO ? content.sampleSettings : {}),
})
if (DEMO) await addSamplePages(payload)
await updateGlobalLocalized('homepage', {
  ...content.homepage,
  offer: {
    enabled: DEMO,
    text: content.demoOffer,
    endsAt: DEMO ? new Date(Date.now() + DEMO_OFFER_DAYS * 86_400_000).toISOString() : null,
  },
  hero: { ...content.homepage.hero, images: [photoIds.sidr, photoIds.wildflower] },
  uses: {
    title: content.uses.title,
    cards: content.uses.cards.map(({ image, link, ...card }) => ({
      ...card,
      image: photoIds[image],
      link: {
        relationTo: link.relationTo,
        value: (link.relationTo === 'products' ? productIds : categoryIds)[link.slug],
      },
    })),
  },
  story: { ...content.homepage.story, image: photoIds.honeycomb },
  corporate: { ...content.homepage.corporate, image: photoIds.table },
})

payload.logger.info(`Seeded ${content.products.length} products${DEMO ? ' with demo offers' : ''}.`)
process.exit(0)
