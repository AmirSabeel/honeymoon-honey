import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import type { ReactNode } from 'react'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getCategories, getPages, getSettings } from '@/lib/catalog'
import { whatsappUrl } from '@/lib/whatsapp'

export async function Footer({ locale }: { locale: Locale }) {
  const [settings, categories, pages, t, nav, site] = await Promise.all([
    getSettings(locale),
    getCategories(locale),
    getPages(locale),
    getTranslations('footer'),
    getTranslations('nav'),
    getTranslations('site'),
  ])
  const columns = [
    {
      title: t('shop'),
      links: [
        { href: '/shop', label: nav('shopAll') },
        ...categories.map((category) => ({
          href: `/categories/${category.slug}`,
          label: category.name,
        })),
        { href: '/gift-boxes', label: nav('giftBoxes') },
      ],
    },
    {
      title: site('name'),
      links: [
        { href: '/#story', label: t('story') },
        { href: '/#company-gifts', label: t('companyGifts') },
      ],
    },
    {
      title: t('help'),
      links: [
        { href: '/track', label: t('trackOrder') },
        { href: '/#how-to-order', label: t('howToOrder') },
        { href: '/#questions', label: t('questions') },
        ...pages.map((page) => ({ href: `/info/${page.slug}`, label: page.name })),
      ],
    },
  ]

  return (
    <footer className="bg-forest-deep pb-20 text-white/75 [--stress:var(--color-honey)] lg:pb-0">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-11 lg:grid-cols-[2.2fr_1fr_1fr_1fr] lg:py-14">
          <div className="max-lg:col-span-2">
            <Link href="/" className="mb-8 inline-block">
              <Image
                src="/brand/logo.svg"
                alt={site('name')}
                width={399}
                height={563}
                className="h-24 w-auto lg:h-28"
              />
            </Link>
            <p className="max-w-[12ch] font-display text-[clamp(1.75rem,2.4vw,2.5rem)] leading-[1.1] text-white rtl:leading-snug">
              {t.rich('tagline', { em: (part) => <em>{part}</em> })}
            </p>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="mb-3 text-[1.375rem] text-white">{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-2 underline-offset-4 hover:text-white hover:underline lg:py-1.5"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <dl className="grid grid-cols-1 gap-x-10 gap-y-6 border-t border-white/15 py-9 text-sm sm:grid-cols-2 lg:flex lg:justify-between">
          {settings.companyName && <Detail title={t('company')}>{settings.companyName}</Detail>}
          {settings.commercialRegistration && (
            <Detail title={t('registration')}>
              <bdi>{settings.commercialRegistration}</bdi>
            </Detail>
          )}
          {settings.address && <Detail title={t('address')}>{settings.address}</Detail>}
          {settings.whatsappNumber && (
            <Detail title={t('whatsapp')}>
              <a href={whatsappUrl(settings.whatsappNumber)} className="hover:underline">
                <bdi dir="ltr">+{settings.whatsappNumber}</bdi>
              </a>
            </Detail>
          )}
          {settings.email && (
            <Detail title={t('email')}>
              <a href={`mailto:${settings.email}`} className="hover:underline">
                {settings.email}
              </a>
            </Detail>
          )}
          {settings.instagramUrl && (
            <Detail title={t('instagram')}>
              <a href={settings.instagramUrl} className="hover:underline">
                <bdi dir="ltr">@{new URL(settings.instagramUrl).pathname.replaceAll('/', '')}</bdi>
              </a>
            </Detail>
          )}
        </dl>

        <p className="border-t border-white/15 py-5 text-sm">
          © {new Date().getFullYear()} {site('name')}. {t('prices')}
        </p>
      </div>
    </footer>
  )
}

function Detail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="max-w-72">
      <dt className="text-white/65">{title}</dt>
      <dd className="mt-1 text-white">{children}</dd>
    </div>
  )
}
