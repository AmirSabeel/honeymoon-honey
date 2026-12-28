import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { bundleCard, productCards } from '@/components/site/ItemCard'
import { Listing } from '@/components/site/Listing'
import type { Locale } from '@/i18n/routing'
import { findBundles, findProducts } from '@/lib/catalog'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return pageMetadata({
    locale,
    path: '/shop',
    title: t('shop.title'),
    description: t('site.description'),
  })
}

export default async function ShopPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const [products, bundles, t] = await Promise.all([
    findProducts(locale),
    findBundles(locale),
    getTranslations('shop'),
  ])
  return (
    <Listing
      locale={locale}
      title={t('title')}
      path="/shop"
      items={[...productCards(products), ...bundles.map(bundleCard)]}
    />
  )
}
