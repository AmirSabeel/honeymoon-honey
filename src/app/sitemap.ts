import type { MetadataRoute } from 'next'

import { routing } from '@/i18n/routing'
import { findBundles, findProducts, getCategories } from '@/lib/catalog'
import { absoluteUrl, languageUrls } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locale = routing.defaultLocale
  const [products, categories, bundles] = await Promise.all([
    findProducts(locale),
    getCategories(locale),
    findBundles(locale),
  ])
  const paths = [
    '',
    '/shop',
    '/gift-boxes',
    ...categories.map(({ slug }) => `/categories/${slug}`),
    ...products.map(({ slug }) => `/products/${slug}`),
    ...bundles.map(({ slug }) => `/gift-boxes/${slug}`),
  ]
  return paths.flatMap((path) =>
    routing.locales.map((language) => ({
      url: absoluteUrl(language, path),
      alternates: { languages: languageUrls(path) },
    })),
  )
}
