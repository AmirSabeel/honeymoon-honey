import type { Locale } from '@/i18n/routing'

// Keeps a number and its unit on one line.
const NBSP = '\u00a0'

// Arabic keeps Latin digits, matching the client's jar labels.
const NUMBER_LOCALE: Record<Locale, string> = { en: 'en', ar: 'ar-u-nu-latn' }

function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(NUMBER_LOCALE[locale], { maximumFractionDigits: 2 }).format(value)
}

export function formatPrice(amount: number, locale: Locale): string {
  const value = formatNumber(amount, locale)
  return locale === 'ar' ? `${value}${NBSP}ر.ق` : `QAR${NBSP}${value}`
}

export function formatWeight(grams: number, locale: Locale): string {
  const inKilos = grams >= 1000
  const value = formatNumber(inKilos ? grams / 1000 : grams, locale)
  if (locale === 'ar') return `${value}${NBSP}${inKilos ? 'كجم' : 'جم'}`
  return `${value}${inKilos ? 'kg' : 'g'}`
}
