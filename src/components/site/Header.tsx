import { Search } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getCategories } from '@/lib/catalog'

import { BagLink } from './BagLink'
import { LanguageSwitch } from './LanguageSwitch'
import { MobileMenu } from './MobileMenu'

export async function Header({ locale }: { locale: Locale }) {
  const [categories, t, site] = await Promise.all([
    getCategories(locale),
    getTranslations('nav'),
    getTranslations('site'),
  ])
  const links = [
    { href: '/shop', label: t('shopAll') },
    ...categories.map((category) => ({
      href: `/categories/${category.slug}`,
      label: category.name,
    })),
    { href: '/gift-boxes', label: t('giftBoxes') },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-20 items-center gap-4">
        <MobileMenu links={links} />
        <Link href="/" className="shrink-0">
          <Image
            src="/brand/logo.png"
            alt={site('name')}
            width={410}
            height={574}
            priority
            sizes="46px"
            className="h-16 w-auto"
          />
        </Link>
        <nav aria-label={t('menu')} className="ms-6 hidden lg:block">
          <ul className="flex gap-6 text-sm font-medium">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="py-2 decoration-honey decoration-2 underline-offset-8 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-auto flex items-center gap-1 sm:gap-3">
          <Link
            href="/search"
            aria-label={t('search')}
            className="grid size-11 place-items-center rounded-full hover:bg-sand"
          >
            <Search className="size-5" aria-hidden />
          </Link>
          <LanguageSwitch />
          <BagLink />
        </div>
      </div>
    </header>
  )
}
