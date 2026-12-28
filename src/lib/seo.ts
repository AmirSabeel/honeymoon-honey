import type { Metadata } from 'next'

import { routing, type Locale } from '@/i18n/routing'

import type { Photo } from './catalog'

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(
  /\/$/,
  '',
)

export const absoluteUrl = (locale: Locale, path = '') => `${siteUrl}/${locale}${path}`

export const languageUrls = (path = '') => ({
  ...Object.fromEntries(routing.locales.map((locale) => [locale, absoluteUrl(locale, path)])),
  'x-default': absoluteUrl(routing.defaultLocale, path),
})

export function pageMetadata(options: {
  locale: Locale
  path?: string
  title?: string
  description?: string
  photo?: Photo
}): Metadata {
  const { locale, path, title, photo } = options
  const description = options.description?.split('\n')[0]
  const url = absoluteUrl(locale, path)
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type: 'website',
      url,
      locale: locale === 'ar' ? 'ar_QA' : 'en_QA',
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images: [
        photo
          ? { url: photo.url, width: photo.width, height: photo.height, alt: photo.alt }
          : { url: '/icon.png', width: 512, height: 512 },
      ],
    },
  }
}
