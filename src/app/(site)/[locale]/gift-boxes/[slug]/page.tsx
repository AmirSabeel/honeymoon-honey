import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { AddToBag } from '@/components/site/AddToBag'
import { Breadcrumbs } from '@/components/site/Breadcrumbs'
import { Gallery } from '@/components/site/Gallery'
import { InfoPanels } from '@/components/site/InfoPanels'
import { bundleCard, bundlePhotos } from '@/components/site/ItemCard'
import { ItemCarousel } from '@/components/site/ItemCarousel'
import { ItemPhoto } from '@/components/site/ItemPhoto'
import { JsonLd } from '@/components/site/JsonLd'
import { OrderNote } from '@/components/site/OrderNote'
import { PriceTag } from '@/components/site/PriceTag'
import { SectionHeading } from '@/components/site/SectionHeading'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { findBundles, getBundle, getSettings } from '@/lib/catalog'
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
  const [t, settings, bundles] = await Promise.all([
    getTranslations(),
    getSettings(locale),
    findBundles(locale),
  ])
  const others = bundles.filter((item) => item.id !== bundle.id)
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
      <div className="product-layout">
        <div className="lg:sticky lg:top-25 lg:self-start">
          {bundle.photos.length > 0 ? (
            <Gallery photos={bundle.photos} />
          ) : (
            <div className="overflow-hidden rounded-card">
              <ItemPhoto photos={photos} sizes="(min-width: 1024px) 570px, 100vw" preload />
            </div>
          )}
        </div>
        <div className="pt-7 lg:pt-2">
          <h1 className="page-title">{bundle.name}</h1>
          <p className="mt-3 text-xl">
            <PriceTag price={bundle.price} badge />
          </p>
          <p className="mt-4 whitespace-pre-line text-muted">
            {bundle.description}
          </p>
          <h2 className="mt-7 text-xl">{t('product.inside')}</h2>
          <ul className="mt-3 mb-6 divide-y divide-line border-y border-line">
            {bundle.contents.map((item) => (
              <li key={item.slug + item.detail} className="flex justify-between gap-4 py-3">
                <Link
                  href={`/products/${item.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {item.name}
                </Link>
                <span className="text-muted">{item.detail}</span>
              </li>
            ))}
          </ul>
          <AddToBag
            item={{ type: 'bundle', id: bundle.id }}
            unitPrice={bundle.price.amount}
            inStock={bundle.inStock}
            stick
          />
          <OrderNote />
          <InfoPanels
            panels={[
              {
                title: t('product.delivery'),
                lines: settings.deliveryNote ? [settings.deliveryNote] : [],
              },
            ]}
          />
        </div>
      </div>
      {others.length > 0 && (
        <section className="overflow-hidden pb-11 lg:pb-16">
          <div className="wrap">
            <SectionHeading title={t('product.more')} tail={1} />
            <ItemCarousel items={others.map(bundleCard)} label={t('product.more')} />
          </div>
        </section>
      )}
    </>
  )
}
