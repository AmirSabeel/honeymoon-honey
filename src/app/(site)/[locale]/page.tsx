import { MessageCircle, PackageCheck, ShoppingBag, Truck } from 'lucide-react'
import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import Image from 'next/image'

import { Carousel } from '@/components/site/Carousel'
import { WhatsAppIcon } from '@/components/site/icons'
import { bundlePhotos, ItemGrid, productCards } from '@/components/site/ItemCard'
import { JsonLd } from '@/components/site/JsonLd'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import {
  findBundles,
  getBestSellers,
  getCategories,
  getHomepage,
  getSettings,
  toPhoto,
  type HomepageView,
  type Photo,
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

const CARD_COLORS = ['bg-honey', 'bg-leaf text-white', 'bg-amber text-white', 'bg-ink text-white']

type UseCard = NonNullable<NonNullable<HomepageView['uses']>['cards']>[number]

function cardHref({ link }: UseCard): string | undefined {
  if (typeof link.value !== 'object') return undefined
  const base = { products: '/products', categories: '/categories', bundles: '/gift-boxes' }
  return `${base[link.relationTo]}/${link.value.slug}`
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  const [home, settings, categories, bestSellers, bundles, t, nav, site] = await Promise.all([
    getHomepage(locale),
    getSettings(locale),
    getCategories(locale),
    getBestSellers(locale),
    findBundles(locale),
    getTranslations('home'),
    getTranslations('nav'),
    getTranslations('site'),
  ])

  const heroPhotos = (home.hero?.images ?? []).map(toPhoto).filter((photo) => photo !== undefined)
  const storyPhoto = toPhoto(home.story?.image)
  const corporatePhoto = toPhoto(home.corporate?.image)
  const clients = home.corporate?.clients ?? []
  const faq = home.faq?.items ?? []
  const giftPhotos = bundles.flatMap(bundlePhotos)
  const categoryPhotos = categories.map((category) => category.photo?.url)
  // Prefer a photo that no category tile already shows.
  const giftPhoto =
    giftPhotos.find((photo) => !categoryPhotos.includes(photo.url)) ?? giftPhotos[0]

  const tiles: { href: string; name: string; photo?: Photo }[] = [
    ...categories.map((category) => ({
      href: `/categories/${category.slug}`,
      name: category.name,
      photo: category.photo,
    })),
    ...(bundles.length > 0
      ? [{ href: '/gift-boxes', name: nav('giftBoxes'), photo: giftPhoto }]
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
          logo: `${siteUrl}/brand/logo.png`,
          areaServed: 'QA',
          ...(settings.whatsappNumber ? { telephone: `+${settings.whatsappNumber}` } : {}),
          ...(settings.instagramUrl ? { sameAs: [settings.instagramUrl] } : {}),
        }}
      />

      <section className="bg-sand">
        <div className="wrap grid min-h-[30rem] items-center gap-x-6 py-10 max-lg:grid-cols-2 lg:grid-cols-[1fr_1.5fr_1fr]">
          <div className="text-center max-lg:order-first max-lg:col-span-2 lg:order-2">
            <h1 className="text-4xl leading-tight sm:text-5xl sm:leading-tight">
              {home.hero?.title}
            </h1>
            {home.hero?.text && (
              <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted">
                {home.hero.text}
              </p>
            )}
            <Link href="/shop" className="btn-primary mt-8 px-9">
              {home.hero?.buttonLabel}
            </Link>
          </div>
          {heroPhotos.map((photo, index) => (
            <Image
              key={photo.url}
              src={photo.url}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              priority
              sizes="(min-width: 1024px) 360px, 50vw"
              className={`mix-blend-multiply ${index === 0 ? 'lg:order-1' : 'lg:order-3'}`}
            />
          ))}
        </div>
      </section>

      {home.hero?.trust && home.hero.trust.length > 0 && (
        <ul className="bg-ink text-sm text-white">
          <li className="wrap">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 py-4 text-center lg:flex lg:justify-around">
              {home.hero.trust.map((item) => (
                <li key={item.id}>{item.label}</li>
              ))}
            </ul>
          </li>
        </ul>
      )}

      <section className="section">
        <div className="wrap">
          <SectionHeader title={t('categories')} href="/shop" label={nav('shopAll')} />
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {tiles.map((tile) => (
              <li key={tile.href}>
                <Link href={tile.href} className="group block text-center">
                  <span className="block aspect-[4/5] overflow-hidden rounded-t-full rounded-b-2xl bg-sand ring-1 ring-line">
                    {tile.photo && (
                      <Image
                        src={tile.photo.url}
                        alt=""
                        width={tile.photo.width}
                        height={tile.photo.height}
                        sizes="(min-width: 1024px) 290px, 50vw"
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                      />
                    )}
                  </span>
                  <span className="mt-4 block font-medium group-hover:underline">{tile.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {bestSellers.length > 0 && (
        <section className="section bg-sand">
          <div className="wrap">
            <SectionHeader title={home.bestSellers?.title} href="/shop" label={t('viewAll')} />
            <div className="mt-8">
              <ItemGrid items={productCards(bestSellers)} />
            </div>
          </div>
        </section>
      )}

      {home.process?.steps && home.process.steps.length > 0 && (
        <section className="section bg-honey">
          <div className="wrap">
            <h2 className="section-title text-center">{home.process.title}</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {home.process.steps.map((step) => {
                const Icon = STEP_ICONS[step.icon]
                return (
                  <li key={step.id} className="text-center">
                    <span className="mx-auto grid size-16 place-items-center rounded-full border-2 border-ink">
                      <Icon className="size-7" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-lg">{step.title}</h3>
                    <p className="mx-auto mt-2 max-w-60 text-sm leading-relaxed">{step.text}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      )}

      {home.uses?.cards && home.uses.cards.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Carousel title={home.uses.title}>
              {home.uses.cards.map((card, index) => {
                const photo = toPhoto(card.image)
                const href = cardHref(card)
                if (!href) return null
                return (
                  <li key={card.id} className="w-[85%] shrink-0 snap-start sm:w-[24rem]">
                    <Link
                      href={href}
                      className={`flex h-56 overflow-hidden rounded-2xl ${CARD_COLORS[index % CARD_COLORS.length]}`}
                    >
                      <span className="flex flex-1 flex-col p-6">
                        <span className="text-xl font-semibold">{card.title}</span>
                        <span className="mt-2 text-sm leading-relaxed">{card.text}</span>
                        <span className="mt-auto text-sm font-medium underline underline-offset-4">
                          {t('shopNow')}
                        </span>
                      </span>
                      {photo && (
                        <Image
                          src={photo.url}
                          alt=""
                          width={photo.width}
                          height={photo.height}
                          sizes="170px"
                          className="h-full w-[42%] object-cover"
                        />
                      )}
                    </Link>
                  </li>
                )
              })}
            </Carousel>
          </div>
        </section>
      )}

      {home.story && (
        <section id="story" className="grid bg-ink text-white lg:grid-cols-2">
          {storyPhoto && (
            <Image
              src={storyPhoto.url}
              alt={storyPhoto.alt}
              width={storyPhoto.width}
              height={storyPhoto.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-72 w-full object-cover lg:h-[34rem]"
            />
          )}
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:px-16">
            <h2 className="section-title">{home.story.title}</h2>
            <p className="mt-6 max-w-lg leading-loose whitespace-pre-line text-white/85">
              {home.story.text}
            </p>
          </div>
        </section>
      )}

      {home.corporate && (
        <section className="section">
          <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {corporatePhoto && (
              <Image
                src={corporatePhoto.url}
                alt={corporatePhoto.alt}
                width={corporatePhoto.width}
                height={corporatePhoto.height}
                sizes="(min-width: 1024px) 600px, 100vw"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            )}
            <div>
              <h2 className="section-title">{home.corporate.title}</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-muted">{home.corporate.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl(settings.whatsappNumber, settings.quoteMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <WhatsAppIcon className="size-5" />
                  {t('quote')}
                </a>
                <Link href="/gift-boxes" className="btn-outline">
                  {t('seeBoxes')}
                </Link>
              </div>
            </div>
          </div>
          {clients.length > 0 && (
            <div className="wrap mt-16 text-center">
              <h2 className="text-lg">{t('clients')}</h2>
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

      {faq.length > 0 && (
        <section className="section bg-sand">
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
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="section-title text-center">{t('faq')}</h2>
            <div className="mt-8 divide-y divide-line rounded-2xl bg-white px-5 ring-1 ring-line sm:px-8">
              {faq.map((item) => (
                <details key={item.id} className="group">
                  <summary className="flex list-none items-center justify-between gap-4 py-5 font-medium [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span
                      aria-hidden
                      className="text-2xl leading-none font-light group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-6 leading-relaxed text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

function SectionHeader({
  title,
  href,
  label,
}: {
  title?: string
  href: string
  label: string
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className="section-title">{title}</h2>
      <Link href={href} className="text-link shrink-0">
        {label}
      </Link>
    </div>
  )
}
