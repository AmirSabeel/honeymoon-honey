import { useLocale, useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
import { absoluteUrl } from '@/lib/seo'

import { JsonLd } from './JsonLd'

export function Breadcrumbs({ trail }: { trail: { name: string; href: string }[] }) {
  const t = useTranslations('nav')
  const locale = useLocale()
  const items = [{ name: t('home'), href: '' }, ...trail]

  return (
    <nav aria-label={t('breadcrumb')} className="wrap py-5 text-sm text-muted">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: absoluteUrl(locale, item.href),
          })),
        }}
      />
      <ol className="flex flex-wrap gap-x-2">
        {items.map((item, index) => (
          <li key={item.href} className="flex gap-x-2">
            {index > 0 && <span aria-hidden>/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-ink">
                {item.name}
              </span>
            ) : (
              <Link href={item.href || '/'} className="hover:underline">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
