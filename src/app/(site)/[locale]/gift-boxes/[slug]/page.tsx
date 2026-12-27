import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { AddToBag } from '@/components/site/AddToBag'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { bundlePhotos } from '@/components/site/ItemCard'
import { ItemPhoto } from '@/components/site/ItemPhoto'
import { JsonLd } from '@/components/site/JsonLd'
import { PriceTag } from '@/components/site/PriceTag'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { getBundle } from '@/lib/catalog'
import { absoluteUrl, pageMetadata, siteUrl } from '@/lib/seo'

type Props = { params: Promise<{ locale: Locale; slug: string }> }

export const generateStaticParams = () => []

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const bundle = await getBundle(locale, slug)
  if (!bundle) return {}
  return pageMetadata({
    locale,
    path: `/gift-boxes/${slug}`,
    title: bundle.name,
    description: bundle.description,
    photo: bundlePhotos(bundle)[0],
  })
}

export default async function GiftBoxPage({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const bundle = await getBundle(locale, slug)
  if (!bundle) notFound()
  const t = await getTranslations()
  const photos = bundlePhotos(bundle)
  const url = absoluteUrl(locale, `/gift-boxes/${slug}`)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: bundle.name,
          description: bundle.description,
          url,
          image: photos.map((photo) => new URL(photo.url, siteUrl).href),
          offers: {
            '@type': 'Offer',
            price: bundle.price.amount,
            priceCurrency: 'QAR',
            availability: `https://schema.org/${bundle.inStock ? 'InStock' : 'OutOfStock'}`,
            url,
          },
        }}
      />
      <Breadcrumbs
        trail={[
          { name: t('nav.giftBoxes'), href: '/gift-boxes' },
          { name: bundle.name, href: `/gift-boxes/${slug}` },
        ]}
      />
      <div className="wrap grid gap-8 pb-20 lg:grid-cols-2 lg:gap-14">
        <div className="self-start rounded-2xl ring-1 ring-line">
          <ItemPhoto photos={photos} sizes="(min-width: 1024px) 600px, 100vw" priority />
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl">{bundle.name}</h1>
          <p className="mt-4 text-2xl">
            <PriceTag price={bundle.price} />
          </p>
          <p className="mt-5 max-w-prose leading-relaxed whitespace-pre-line text-muted">
            {bundle.description}
          </p>
          <h2 className="mt-7 text-sm">{t('product.inside')}</h2>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {bundle.contents.map((item) => (
              <li key={item.slug + item.detail} className="flex justify-between gap-4 py-3">
                <Link href={`/products/${item.slug}`} className="hover:underline">
                  {item.name}
                </Link>
                <span className="text-muted">{item.detail}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <AddToBag item={{ type: 'bundle', id: bundle.id }} inStock={bundle.inStock} />
          </div>
        </div>
      </div>
    </>
  )
}
