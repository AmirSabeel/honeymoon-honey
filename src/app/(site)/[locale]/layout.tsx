import type { Metadata, Viewport } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Alexandria } from 'next/font/google'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import '../globals.css'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { OfferBar } from '@/components/site/OfferBar'
import { WhatsAppButton } from '@/components/site/WhatsAppButton'
import { routing } from '@/i18n/routing'
import { siteUrl } from '@/lib/seo'

const alexandria = Alexandria({
  subsets: ['latin', 'arabic'],
  variable: '--font-alexandria',
  display: 'swap',
})

// Pages are cached and refreshed when content is saved. The timer covers offers that end on their own.
export const revalidate = 300

// Nothing is built ahead of time, so a build does not need the database.
export const generateStaticParams = () => []

export const viewport: Viewport = { themeColor: '#f9b317' }

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) return {}
  const t = await getTranslations({ locale, namespace: 'site' })
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('name'), template: `%s | ${t('name')}` },
    description: t('description'),
  }
}

export default async function SiteLayout({ children, params }: Props & { children: ReactNode }) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const t = await getTranslations('nav')

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={alexandria.variable}>
      <body className="flex min-h-dvh flex-col font-sans">
        <NextIntlClientProvider>
          <a
            href="#content"
            className="btn-primary fixed start-4 top-4 z-50 -translate-y-24 focus:translate-y-0"
          >
            {t('skip')}
          </a>
          <OfferBar locale={locale} />
          <Header locale={locale} />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer locale={locale} />
          <WhatsAppButton locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
