import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { bundleCard } from '@/components/site/ItemCard'
import { Listing } from '@/components/site/Listing'
import type { Locale } from '@/i18n/routing'
import { findBundles } from '@/lib/catalog'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return pageMetadata({
    locale,
    path: '/gift-boxes',
    title: t('nav.giftBoxes'),
    description: t('shop.giftBoxesText'),
  })
}

export default async function GiftBoxesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const [bundles, t] = await Promise.all([findBundles(locale), getTranslations()])
  return (
    <Listing
      locale={locale}
      title={t('nav.giftBoxes')}
      text={t('shop.giftBoxesText')}
      path="/gift-boxes"
      items={bundles.map(bundleCard)}
    />
  )
}
