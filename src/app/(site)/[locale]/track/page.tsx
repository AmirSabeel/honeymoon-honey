import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Suspense } from 'react'

import { TrackOrder } from '@/components/site/TrackOrder'
import type { Locale } from '@/i18n/routing'

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'track' })
  return { title: t('title'), robots: { index: false } }
}

export default async function TrackPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('track')
  return (
    <div className="wrap py-10 lg:pt-10 lg:pb-16">
      <h1 className="page-title">{t('title')}</h1>
      <p className="mt-3 mb-8 max-w-2xl text-muted">{t('text')}</p>
      <Suspense>
        <TrackOrder />
      </Suspense>
    </div>
  )
}
