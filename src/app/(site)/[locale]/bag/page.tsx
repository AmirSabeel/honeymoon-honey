import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { Bag } from '@/components/site/Bag'
import type { Locale } from '@/i18n/routing'
import { getSettings } from '@/lib/catalog'

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'bag' })
  return { title: t('title'), robots: { index: false } }
}

export default async function BagPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const [settings, t] = await Promise.all([getSettings(locale), getTranslations('bag')])
  return (
    <div className="wrap py-10 lg:pt-10 lg:pb-16">
      <h1 className="page-title mb-6">{t('title')}</h1>
      <Bag deliveryNote={settings.deliveryNote} />
    </div>
  )
}
