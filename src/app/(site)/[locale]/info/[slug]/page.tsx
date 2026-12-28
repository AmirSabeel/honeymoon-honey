import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import type { Locale } from '@/i18n/routing'
import { getPages } from '@/lib/catalog'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: Locale; slug: string }> }

export const generateStaticParams = () => []

const findPage = async (locale: Locale, slug: string) =>
  (await getPages(locale)).find((page) => page.slug === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const page = await findPage(locale, slug)
  if (!page) return {}
  return pageMetadata({
    locale,
    path: `/info/${slug}`,
    title: page.name,
    description: page.text.split('\n')[0] ?? '',
  })
}

export default async function InfoPage({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const page = await findPage(locale, slug)
  if (!page) notFound()

  return (
    <>
      <Breadcrumbs trail={[{ name: page.name, href: `/info/${slug}` }]} />
      <div className="wrap pt-2 pb-15 lg:pt-6 lg:pb-25">
        <h1 className="page-title">{page.name}</h1>
        <div className="mt-6 max-w-2xl space-y-4 whitespace-pre-line text-muted">
          {page.text.split(/\n\s*\n/).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </>
  )
}
