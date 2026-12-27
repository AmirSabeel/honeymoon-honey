import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import Form from 'next/form'

import { bundleCard, ItemGrid, productCards } from '@/components/site/ItemCard'
import type { Locale } from '@/i18n/routing'
import { searchCatalog } from '@/lib/catalog'

type Props = {
  params: Promise<{ locale: Locale }>
  searchParams: Promise<{ q?: string | string[] }>
}

// The layout caches pages by default, but results depend on the query string.
export const dynamic = 'force-dynamic'

const MAX_QUERY_LENGTH = 80

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'shop' })
  return { title: t('searchTitle'), robots: { index: false } }
}

export default async function SearchPage({ params, searchParams }: Props) {
  const [{ locale }, { q }] = await Promise.all([params, searchParams])
  setRequestLocale(locale)
  const [t, nav] = await Promise.all([getTranslations('shop'), getTranslations('nav')])

  const query = (typeof q === 'string' ? q : '').trim().slice(0, MAX_QUERY_LENGTH)
  const results = query ? await searchCatalog(locale, query) : undefined
  const items = results
    ? [...productCards(results.products), ...results.bundles.map(bundleCard)]
    : []

  return (
    <div className="wrap py-12 pb-20">
      <h1 className="text-3xl sm:text-4xl">{t('searchTitle')}</h1>
      <Form action={`/${locale}/search`} role="search" className="mt-6 flex max-w-xl gap-3">
        <input
          key={query}
          type="search"
          name="q"
          defaultValue={query}
          maxLength={MAX_QUERY_LENGTH}
          aria-label={nav('searchPlaceholder')}
          placeholder={nav('searchPlaceholder')}
          className="field rounded-full"
        />
        <button type="submit" className="btn-primary">
          {nav('search')}
        </button>
      </Form>
      <p className="my-8 text-muted">
        {!query && t('searchHint')}
        {query && items.length === 0 && t('noResults', { query })}
        {items.length > 0 && t('resultsFor', { query })}
      </p>
      <ItemGrid items={items} />
    </div>
  )
}
