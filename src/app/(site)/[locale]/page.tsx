import { MessageCircle, PackageCheck, ShoppingBag, Truck } from 'lucide-react'
import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import Image from 'next/image'

import { ArrowLink } from '@/components/site/ArrowLink'
import { CollectionTile } from '@/components/site/CollectionTile'
import { Emphasis } from '@/components/site/Emphasis'
import { Faq } from '@/components/site/Faq'
import { Hero } from '@/components/site/Hero'
import { WhatsAppIcon } from '@/components/site/icons'
import { bundleCard, giftCover, productCards } from '@/components/site/ItemCard'
import { ItemCarousel } from '@/components/site/ItemCarousel'
import { JsonLd } from '@/components/site/JsonLd'
import { SectionHeading } from '@/components/site/SectionHeading'
import { PillTabs } from '@/components/site/Tabs'
import type { Locale } from '@/i18n/routing'
import {
  findBundles,
  findProducts,
  getBestSellers,
  getCategories,
  getHomepage,
  getSettings,
  toPhoto,
  toPhotos,
} from '@/lib/catalog'
import { absoluteUrl, pageMetadata, siteUrl } from '@/lib/seo'
import { whatsappUrl } from '@/lib/whatsapp'

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'site' })
  return pageMetadata({ locale, description: t('description') })
}

const STEP_ICONS = {
  bag: ShoppingBag,
  message: MessageCircle,
  check: PackageCheck,
  delivery: Truck,
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  const [home, settings, categories, products, bestSellers, bundles, t, nav, site] =
    await Promise.all([
      getHomepage(locale),
      getSettings(locale),
      getCategories(locale),
      findProducts(locale),
      getBestSellers(locale),
      findBundles(locale),
      getTranslations('home'),
      getTranslations('nav'),
      getTranslations('site'),
    ])

  const slides = [home.hero, ...(home.hero?.slides ?? [])]
    .map((slide) => ({ title: slide.title, photos: toPhotos(slide.images) }))
    .filter((slide, index) => index === 0 || slide.photos.length > 0)
  const storyPhoto = toPhoto(home.story?.image)
  const corporatePhoto = toPhoto(home.corporate?.image)
  const clients = home.corporate?.clients ?? []
  const faq = home.faq?.items ?? []
  const tabs = [
    { key: 'best', label: home.bestSellers?.title ?? '', items: productCards(bestSellers) },
    { key: 'all', label: t('allHoney'), items: productCards(products) },
    { key: 'gifts', label: nav('giftBoxes'), items: bundles.map(bundleCard) },
  ]
    .filter((tab) => tab.items.length > 0)
    .map(({ key, label, items }) => ({
      key,
      label,
      content: <ItemCarousel items={items} label={label} />,
    }))

  const tiles = [
    ...categories.map((category) => ({
      href: `/categories/${category.slug}`,
      name: category.name,
      photo: category.photo,
    })),
    ...(bundles.length > 0
      ? [{ href: '/gift-boxes', name: nav('giftBoxes'), photo: giftCover(bundles) }]
      : []),
  ]

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Store',
          name: site('name'),
          url: absoluteUrl(locale),
          logo: `${siteUrl}/icon.png`,
          areaServed: 'QA',
          ...(settings.whatsappNumber ? { telephone: `+${settings.whatsappNumber}` } : {}),
          ...(settings.instagramUrl ? { sameAs: [settings.instagramUrl] } : {}),
        }}
      />

      <Hero slides={slides} buttonLabel={home.hero.buttonLabel} />

      {/* Everything below slides over the banner. */}
      <div className="relative -mt-5 rounded-t-card bg-white">
      {tabs.length > 0 && (
        <section className="section overflow-hidden">
          <div className="wrap">
            <PillTabs title={t.rich('findHoney', { em: (part) => <em>{part}</em> })} tabs={tabs} />
          </div>
        </section>
      )}

      <section className="pb-11 lg:pb-16">
        <div className="wrap">
          <SectionHeading title={t('categories')} tail={2} centered />
          <ul className="reveal grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {tiles.map((tile) => (
              <li key={tile.href}>
                <CollectionTile {...tile} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {home.story && (
        <section
          id="story"
          className="grid bg-forest-deep text-white [--stress:var(--color-honey)] lg:grid-cols-2"
        >
          {storyPhoto && (
            <Image
              src={storyPhoto.url}
              alt={storyPhoto.alt}
              width={storyPhoto.width}
              height={storyPhoto.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-square w-full object-cover lg:aspect-auto lg:h-120"
            />
          )}
          <div className="reveal flex flex-col items-center justify-center px-5 py-11 text-center lg:px-12">
            <h2 className="section-title max-w-[16ch]">
              <Emphasis text={home.story.title} tail={1} />
            </h2>
            <p className="mt-4 max-w-md whitespace-pre-line text-white/80 rtl:leading-loose">
              {home.story.text}
            </p>
            <ArrowLink href="/shop" className="mt-6">
              {t('storyLink')}
            </ArrowLink>
          </div>
        </section>
      )}

      {home.corporate && (
        <section id="company-gifts" className="section bg-mist">
          <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="section-title">
                <Emphasis text={home.corporate.title} tail={2} />
              </h2>
              <p className="mt-4 max-w-md text-muted">{home.corporate.text}</p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <ArrowLink href="/gift-boxes">{t('seeBoxes')}</ArrowLink>
                {settings.whatsappNumber && (
                  <a
                    href={whatsappUrl(settings.whatsappNumber, settings.quoteMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <WhatsAppIcon className="size-5" />
                    {t('quote')}
                  </a>
                )}
              </div>
            </div>
            {corporatePhoto && (
              <Image
                src={corporatePhoto.url}
                alt={corporatePhoto.alt}
                width={corporatePhoto.width}
                height={corporatePhoto.height}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="reveal aspect-[5/4] w-full rounded-card object-cover max-lg:order-first lg:aspect-auto lg:h-90"
              />
            )}
          </div>
          {clients.length > 0 && (
            <div className="wrap pt-11 text-center">
              <h2 className="text-xl">{t('clients')}</h2>
              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
                {clients.map((client) => {
                  const logo = toPhoto(client.logo)
                  return (
                    logo && (
                      <li key={client.id}>
                        <Image
                          src={logo.url}
                          alt={client.name}
                          width={logo.width}
                          height={logo.height}
                          sizes="160px"
                          className="h-14 w-auto max-w-40 object-contain"
                        />
                      </li>
                    )
                  )
                })}
              </ul>
            </div>
          )}
        </section>
      )}

      {home.process?.steps && home.process.steps.length > 0 && (
        <section id="how-to-order" className="section">
          <div className="wrap">
            <SectionHeading title={home.process.title} tail={1} centered />
            <ol className="reveal grid grid-cols-2 gap-x-5 gap-y-10 text-center lg:grid-cols-4">
              {home.process.steps.map((step) => {
                const Icon = STEP_ICONS[step.icon]
                return (
                  <li key={step.id}>
                    <span className="mx-auto grid size-16 place-items-center rounded-full bg-honey/25">
                      <Icon className="size-7" strokeWidth={1.25} aria-hidden />
                    </span>
                    <h3 className="card-title mt-4">{step.title}</h3>
                    <p className="mx-auto mt-1.5 max-w-64 text-muted">{step.text}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      )}

      {faq.length > 0 && (
        <section id="questions" className="pb-11 lg:pb-16">
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faq.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
              })),
            }}
          />
          <div className="wrap grid gap-x-14 border-t border-line pt-11 lg:grid-cols-[1fr_1.7fr] lg:pt-16">
            <SectionHeading title={t('faq')} tail={1} />
            <Faq items={faq} />
          </div>
        </section>
      )}
      </div>
    </>
  )
}
