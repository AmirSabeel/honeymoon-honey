'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export interface NavSection {
  title?: string
  links: { href: string; label: string }[]
}

export function NavLinks({ sections }: { sections: NavSection[] }) {
  const pathname = usePathname()
  // An open order or product keeps its list marked. Every page starts with /admin, so that one must match.
  const isCurrent = (href: string) =>
    pathname === href || (href !== '/admin' && pathname.startsWith(`${href}/`))

  return sections.map(({ title, links }) => (
    <div key={title ?? ''} className="hm-nav-group">
      {title && <h2>{title}</h2>}
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} prefetch={false} aria-current={isCurrent(href) ? 'page' : undefined}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  ))
}
