import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { ItemGrid, productCards } from '@/components/site/ItemCard'
import { JsonLd } from '@/components/site/JsonLd'
import { ProductDetails } from '@/components/site/ProductDetails'
import type { Locale } from '@/i18n/routing'
import { findProducts, getProduct } from '@/lib/catalog'
import { absoluteUrl, pageMetadata, siteUrl } from '@/lib/seo'

type Props = { params: Promise<{ locale: Locale; slug: string }> }

const RELATED_LIMIT = 4

export const generateStaticParams = () => []

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const product = await getProduct(locale, slug)
  if (!product) return {}
  return pageMetadata({
    locale,
    path: `/products/${slug}`,
    title: product.name,
    description: product.description,
    photo: product.photos[0],
  })
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const product = await getProduct(locale, slug)
  if (!product) notFound()

  const [others, t] = await Promise.all([
    findProducts(locale, { slug: { not_equals: slug } }),
    getTranslations('product'),
  ])
  const sameCategory = (item: (typeof others)[number]) =>
    Number(item.category?.slug === product.category?.slug)
  const related = others
    .toSorted((a, b) => sameCategory(b) - sameCategory(a))
    .slice(0, RELATED_LIMIT)
  const url = absoluteUrl(locale, `/products/${slug}`)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.description,
          url,
          image: product.photos.map((photo) => new URL(photo.url, siteUrl).href),
          offers: product.variants.map((variant) => ({
            '@type': 'Offer',
            name: variant.label,
            price: variant.price.amount,
            priceCurrency: 'QAR',
            availability: `https://schema.org/${variant.inStock ? 'InStock' : 'OutOfStock'}`,
            url,
          })),
        }}
      />
      <Breadcrumbs
        trail={[
          ...(product.category
            ? [{ name: product.category.name, href: `/categories/${product.category.slug}` }]
            : []),
          { name: product.name, href: `/products/${slug}` },
        ]}
      />
      <div className="wrap pb-20">
        <ProductDetails key={product.id} product={product} />
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="section-title mb-8">{t('more')}</h2>
            <ItemGrid items={productCards(related)} />
          </section>
        )}
      </div>
    </>
  )
}
