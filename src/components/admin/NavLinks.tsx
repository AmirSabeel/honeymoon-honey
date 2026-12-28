'use client'

import { useTranslation } from '@payloadcms/ui'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { adminLocale } from '@/lib/order-status'

const LINKS = [
  { href: '/admin/new-order', en: 'New order', ar: 'طلب جديد' },
  { href: '/admin/inventory', en: 'Inventory', ar: 'المخزون' },
]

/** The pages staff open most, above Payload's own menu. */
export function NavLinks() {
  const { i18n } = useTranslation()
  const locale = adminLocale(i18n.language)
  const pathname = usePathname()
  return (
    <ul className="hm-nav-links">
      {LINKS.map((link) => (
        <li key={link.href}>
          <Link href={link.href} aria-current={pathname === link.href ? 'page' : undefined}>
            {link[locale]}
          </Link>
        </li>
      ))}
    </ul>
  )
}
