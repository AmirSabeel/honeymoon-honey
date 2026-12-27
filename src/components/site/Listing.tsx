import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getCategories } from '@/lib/catalog'

import { Breadcrumbs } from './Breadcrumbs'
import type { CardItem } from './ItemCard'
import { SortableGrid } from './SortableGrid'

/** Shared by the shop, category and gift box pages. */
export async function Listing({
  locale,
  title,
  text,
  path,
  items,
}: {
  locale: Locale
  title: string
  text?: string
  path: string
  items: CardItem[]
}) {
  const [categories, t, nav] = await Promise.all([
    getCategories(locale),
    getTranslations('shop'),
    getTranslations('nav'),
  ])
  const tabs = [
    { href: '/shop', name: t('all') },
    ...categories.map((category) => ({
      href: `/categories/${category.slug}`,
      name: category.name,
    })),
    { href: '/gift-boxes', name: nav('giftBoxes') },
  ]

  return (
    <>
      <Breadcrumbs trail={[{ name: title, href: path }]} />
      <div className="wrap pb-20">
        <h1 className="text-3xl sm:text-4xl">{title}</h1>
        {text && <p className="mt-3 max-w-2xl leading-relaxed text-muted">{text}</p>}
        <ul className="no-scrollbar -mx-4 my-8 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {tabs.map((tab) => {
            const active = tab.href === path
            return (
              <li key={tab.href} className="shrink-0">
                <Link
                  href={tab.href}
                  aria-current={active ? 'page' : undefined}
                  className={`grid h-11 place-items-center rounded-full border px-5 text-sm font-medium ${
                    active ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'
                  }`}
                >
                  {tab.name}
                </Link>
              </li>
            )
          })}
        </ul>
        <SortableGrid key={path} items={items} />
      </div>
    </>
  )
}
