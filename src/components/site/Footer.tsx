import { getTranslations } from 'next-intl/server'
import Image from 'next/image'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getCategories, getSettings } from '@/lib/catalog'
import { whatsappUrl } from '@/lib/whatsapp'

export async function Footer({ locale }: { locale: Locale }) {
  const [settings, categories, t, nav, site] = await Promise.all([
    getSettings(locale),
    getCategories(locale),
    getTranslations('footer'),
    getTranslations('nav'),
    getTranslations('site'),
  ])
  const linkClass = 'inline-block py-1.5 hover:underline'

  return (
    <footer className="bg-ink pb-24 text-sm text-white/85 sm:pb-0">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Image
            src="/brand/logo.png"
            alt={site('name')}
            width={410}
            height={574}
            sizes="70px"
            className="h-24 w-auto"
          />
          <p className="mt-5 max-w-sm leading-relaxed">{site('description')}</p>
        </div>
        <div>
          <h2 className="mb-3 text-base text-white">{t('shop')}</h2>
          <ul>
            <li>
              <Link href="/shop" className={linkClass}>
                {nav('shopAll')}
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categories/${category.slug}`} className={linkClass}>
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/gift-boxes" className={linkClass}>
                {nav('giftBoxes')}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-base text-white">{t('contact')}</h2>
          <ul>
            {settings.whatsappNumber && (
              <li>
                <a href={whatsappUrl(settings.whatsappNumber)} className={linkClass}>
                  {t('whatsapp')} <bdi dir="ltr">+{settings.whatsappNumber}</bdi>
                </a>
              </li>
            )}
            {settings.instagramUrl && (
              <li>
                <a href={settings.instagramUrl} className={linkClass}>
                  {t('instagram')}
                </a>
              </li>
            )}
            {settings.email && (
              <li>
                <a href={`mailto:${settings.email}`} className={linkClass}>
                  {settings.email}
                </a>
              </li>
            )}
            {settings.address && <li className="py-1.5">{settings.address}</li>}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/15 py-5 text-center text-xs">
        © {new Date().getFullYear()} {site('name')}
      </p>
    </footer>
  )
}
