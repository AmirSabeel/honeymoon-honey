import {
  commitTransaction,
  initTransaction,
  killTransaction,
  type PayloadHandler,
  type PayloadRequest,
} from 'payload'

import { revalidateSite } from '@/hooks/revalidate'
import { parseProducts, stringifyProducts, type CsvProduct } from '@/lib/products-csv'

const MAX_BYTES = 2 * 1024 * 1024

const fail = (status: number, ...errors: string[]) => Response.json({ errors }, { status })

export const exportProductsCsv: PayloadHandler = async (req) => {
  if (!req.user) return fail(401, 'Unauthorized')

  const { docs } = await req.payload.find({
    collection: 'products',
    locale: 'all',
    depth: 1,
    pagination: false,
    sort: 'slug',
    req,
  })

  const products = docs.map((doc): CsvProduct => {
    // locale: 'all' returns { en, ar } objects, which the generated types do not describe.
    const name = doc.name as unknown as Partial<CsvProduct['name']>
    const description = (doc.description ?? {}) as unknown as Partial<CsvProduct['description']>
    return {
      slug: doc.slug,
      name: { en: name.en ?? '', ar: name.ar ?? '' },
      description: { en: description.en ?? '', ar: description.ar ?? '' },
      category: typeof doc.category === 'object' ? doc.category.slug : '',
      inStock: doc.inStock ?? true,
      featured: doc.featured ?? false,
      variants: doc.variants.map((variant) => ({
        grams: variant.grams,
        price: variant.price,
        salePrice: variant.salePrice ?? null,
        inStock: variant.inStock ?? true,
        ...(typeof variant.stock === 'number' ? { stock: variant.stock } : {}),
      })),
    }
  })

  return new Response(stringifyProducts(products), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="products.csv"',
      'Cache-Control': 'no-store',
    },
  })
}

async function upsertProduct(req: PayloadRequest, product: CsvProduct, category: number) {
  const { docs } = await req.payload.find({
    collection: 'products',
    where: { slug: { equals: product.slug } },
    depth: 0,
    limit: 1,
    req,
  })
  const existing = docs[0]

  const data = {
    slug: product.slug,
    name: product.name.en,
    description: product.description.en,
    category,
    inStock: product.inStock,
    featured: product.featured,
    // Match weights on grams so photos and ids (used by saved carts) survive an import.
    variants: product.variants.map((variant) => {
      const current = existing?.variants.find((item) => item.grams === variant.grams)
      return {
        ...variant,
        stock: variant.stock ?? current?.stock,
        ...(current ? { id: current.id, photo: current.photo } : {}),
      }
    }),
  }

  const saved = existing
    ? await req.payload.update({ collection: 'products', id: existing.id, data, locale: 'en', req })
    : await req.payload.create({ collection: 'products', data, locale: 'en', req })

  await req.payload.update({
    collection: 'products',
    id: saved.id,
    data: { name: product.name.ar, description: product.description.ar },
    locale: 'ar',
    req,
  })

  return existing ? 'updated' : 'created'
}

export const importProductsCsv: PayloadHandler = async (req) => {
  if (!req.user) return fail(401, 'Unauthorized')

  const file = (await req.formData?.())?.get('file')
  if (!(file instanceof File)) return fail(400, 'Choose a CSV file')
  if (file.size > MAX_BYTES) return fail(413, 'The file is larger than 2 MB')

  const { products, errors } = parseProducts(await file.text())

  const categories = await req.payload.find({
    collection: 'categories',
    depth: 0,
    pagination: false,
    req,
  })
  const categoryIds = new Map(categories.docs.map((doc) => [doc.slug, doc.id]))
  for (const product of products) {
    if (!categoryIds.has(product.category)) {
      errors.push(`${product.slug}: category "${product.category}" does not exist`)
    }
  }
  if (errors.length > 0) return fail(422, ...errors)

  // All or nothing: a failed row leaves the catalog as it was.
  const ownsTransaction = await initTransaction(req)
  const counts = { created: 0, updated: 0 }
  req.context.skipRevalidate = true
  try {
    for (const product of products) {
      counts[await upsertProduct(req, product, categoryIds.get(product.category)!)] += 1
    }
    if (ownsTransaction) await commitTransaction(req)
  } catch (error) {
    await killTransaction(req)
    req.payload.logger.error({ err: error, msg: 'Product CSV import failed' })
    return fail(500, 'Import failed. Nothing was changed.')
  }
  req.context.skipRevalidate = false
  revalidateSite(req)

  return Response.json(counts)
}
