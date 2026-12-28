import { NavHamburger, NavWrapper } from '@payloadcms/next/client'
import { getTranslation } from '@payloadcms/translations'
import { Logout } from '@payloadcms/ui'
import type { ServerProps } from 'payload'

import { adminLocale } from '@/lib/order-status'

import { NavBrand, ShopLink } from './Brand'
import { NavLinks, type NavSection } from './NavLinks'

type Item =
  | { href: string; label: { en: string; ar: string } }
  | { collection: string }
  | { global: string }

const DASHBOARD = { href: '/admin', label: { en: 'Dashboard', ar: 'لوحة التحكم' } }

/** Sections follow the work: orders first, then what is sold, then the site and its settings. */
const SECTIONS: { title: { en: string; ar: string }; items: Item[] }[] = [
  {
    title: { en: 'Sales', ar: 'المبيعات' },
    items: [
      { collection: 'orders' },
      { href: '/admin/new-order', label: { en: 'New order', ar: 'طلب جديد' } },
    ],
  },
  {
    title: { en: 'Catalog', ar: 'المنتجات' },
    items: [
      { collection: 'products' },
      { href: '/admin/inventory', label: { en: 'Inventory', ar: 'المخزون' } },
      { collection: 'bundles' },
      { collection: 'categories' },
    ],
  },
  {
    title: { en: 'Website', ar: 'الموقع' },
    items: [{ global: 'homepage' }, { collection: 'pages' }, { collection: 'media' }],
  },
  {
    title: { en: 'Settings', ar: 'الإعدادات' },
    items: [{ global: 'site-settings' }, { collection: 'users' }],
  },
]

/** The side menu. A new collection or global has to be added to SECTIONS to show here. */
export function Nav({ i18n, payload, visibleEntities }: ServerProps) {
  const locale = adminLocale(i18n.language)

  const toLinks = (item: Item) => {
    if ('href' in item) return [{ href: item.href, label: item.label[locale] }]
    if ('collection' in item) {
      const entity = payload.config.collections.find(({ slug }) => slug === item.collection)
      if (!entity || !visibleEntities?.collections.includes(entity.slug)) return []
      const label = getTranslation(entity.labels.plural, i18n)
      return [{ href: `/admin/collections/${entity.slug}`, label }]
    }
    const entity = payload.config.globals.find(({ slug }) => slug === item.global)
    if (!entity || !visibleEntities?.globals.includes(entity.slug)) return []
    return [{ href: `/admin/globals/${entity.slug}`, label: getTranslation(entity.label, i18n) }]
  }

  const sections: NavSection[] = [
    { links: toLinks(DASHBOARD) },
    ...SECTIONS.map(({ title, items }) => ({ title: title[locale], links: items.flatMap(toLinks) })),
  ]

  return (
    <NavWrapper baseClass="nav">
      <nav className="nav__wrap">
        <NavBrand i18n={i18n} />
        <NavLinks sections={sections.filter(({ links }) => links.length > 0)} />
        <ShopLink i18n={i18n} />
        <div className="nav__controls">
          <Logout />
        </div>
      </nav>
      <div className="nav__header">
        <div className="nav__header-content">
          <NavHamburger baseClass="nav" />
        </div>
      </div>
    </NavWrapper>
  )
}
