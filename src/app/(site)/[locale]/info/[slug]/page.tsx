import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import type { Locale } from '@/i18n/routing'
import { getPages } from '@/lib/catalog'
import { pageSummary, parsePageText } from '@/lib/page-text'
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
    description: pageSummary(page.text),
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
        <div className="mt-6 max-w-2xl space-y-4 text-muted">
          {parsePageText(page.text).map((block, index) => {
            if (block.type === 'heading')
              return (
                <h2 key={index} className="card-title pt-5 text-ink">
                  {block.text}
                </h2>
              )
            if (block.type === 'list')
              return (
                <ul key={index} className="list-disc space-y-1.5 ps-5">
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              )
            return (
              <p key={index} className="whitespace-pre-line">
                {block.text}
              </p>
            )
          })}
        </div>
      </div>
    </>
  )
}
