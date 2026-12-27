import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { productCards } from '@/components/site/ItemCard'
import { Listing } from '@/components/site/Listing'
import type { Locale } from '@/i18n/routing'
import { findProducts, getCategories } from '@/lib/catalog'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: Locale; slug: string }> }

export const generateStaticParams = () => []

async function findCategory(locale: Locale, slug: string) {
  return (await getCategories(locale)).find((category) => category.slug === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const category = await findCategory(locale, slug)
  if (!category) return {}
  return pageMetadata({
    locale,
    path: `/categories/${slug}`,
    title: category.name,
    description: category.description,
    photo: category.photo,
  })
}

export default async function CategoryPage({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const category = await findCategory(locale, slug)
  if (!category) notFound()
  const products = await findProducts(locale, { category: { equals: category.id } })
  return (
    <Listing
      locale={locale}
      title={category.name}
      text={category.description}
      path={`/categories/${slug}`}
      items={productCards(products)}
    />
  )
}
