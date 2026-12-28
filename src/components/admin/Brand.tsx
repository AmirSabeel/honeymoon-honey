import type { I18nClient } from '@payloadcms/translations'
import Link from 'next/link'

import { adminLocale } from '@/lib/order-status'

type Props = { i18n: I18nClient }

const LABELS = {
  en: { name: 'Honeymoon', home: 'Honeymoon, dashboard', shop: 'Open the shop' },
  ar: { name: 'شهر العسل', home: 'شهر العسل، لوحة التحكم', shop: 'افتح المتجر' },
}

/* Plain images: these are small SVG files, which the image optimiser does not handle. */
/* eslint-disable @next/next/no-img-element */

/** Sign-in page. */
export function BrandLogo({ i18n }: Props) {
  const { name } = LABELS[adminLocale(i18n.language)]
  return <img src="/brand/logo.svg" alt={name} width={113} height={160} />
}

/** Home link in the top bar. */
export const BrandIcon = () => <img src="/brand/beehive.svg" alt="" className="hm-icon" />

/** Top of the side menu. */
export function NavBrand({ i18n }: Props) {
  const locale = adminLocale(i18n.language)
  return (
    <Link href="/admin" className="hm-nav-brand" aria-label={LABELS[locale].home}>
      <img src={`/brand/wordmark-${locale}.svg`} alt="" />
    </Link>
  )
}

/** Bottom of the side menu. */
export function ShopLink({ i18n }: Props) {
  const locale = adminLocale(i18n.language)
  return (
    <a href={`/${locale}`} target="_blank" rel="noreferrer" className="hm-shop-link">
      {LABELS[locale].shop}
    </a>
  )
}
