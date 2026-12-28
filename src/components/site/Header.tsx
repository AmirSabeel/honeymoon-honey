import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import {
  findBundles,
  findProducts,
  getCategories,
  getHomepage,
  getSearchItems,
  getSettings,
  toPhoto,
} from '@/lib/catalog'
import { whatsappUrl } from '@/lib/whatsapp'

import { BagLink } from './BagLink'
import { HeaderShell } from './HeaderShell'
import { giftCover } from './ItemCard'
import { LanguageSwitch } from './LanguageSwitch'
import { Logo } from './Logo'
import { MainNav } from './MainNav'
import { SearchButton } from './SearchButton'
import { SearchDialog } from './SearchDialog'
import { SiteMenu } from './SiteMenu'

export async function Header({ locale }: { locale: Locale }) {
  const [categories, products, bundles, home, settings, t, footer] = await Promise.all([
    getCategories(locale),
    findProducts(locale),
    findBundles(locale),
    getHomepage(locale),
    getSettings(locale),
    getTranslations('nav'),
    getTranslations('footer'),
  ])
  const searchItems = await getSearchItems(locale, t('giftBoxes'))

  const collections = [
    ...categories.map((category) => ({
      href: `/categories/${category.slug}`,
      label: category.name,
      photo: category.photo,
    })),
    { href: '/gift-boxes', label: t('giftBoxes'), photo: giftCover(bundles) },
  ]
  const honeys = products.map((product) => ({
    href: `/products/${product.slug}`,
    label: product.name,
    photo: product.photos[0],
  }))
  const more = [
    { href: '/#story', label: footer('story') },
    { href: '/#company-gifts', label: footer('companyGifts') },
    { href: '/track', label: footer('trackOrder') },
    { href: '/#how-to-order', label: footer('howToOrder') },
    { href: '/#questions', label: footer('questions') },
  ]
  const gifts = home.corporate && {
    href: '/gift-boxes',
    title: home.corporate.title,
    photo: toPhoto(home.corporate.image),
  }

  return (
    <>
      <HeaderShell>
        <div className="mx-auto grid h-full max-w-page grid-cols-[1fr_auto_1fr] items-center gap-1 px-1 min-[22rem]:gap-2 min-[22rem]:px-2 transition-[padding] duration-350 ease-out-soft sm:px-5 lg:px-8 lg:group-data-floating/header:px-6">
          <div className="flex h-full items-center">
            <SiteMenu
              collections={collections}
              links={more}
              whatsapp={settings.whatsappNumber ? whatsappUrl(settings.whatsappNumber) : undefined}
            />
            <MainNav collections={collections} honeys={honeys} story={more[0]!} gifts={gifts} />
          </div>
          <Link href="/">
            <Logo />
          </Link>
          <div className="flex items-center justify-end lg:gap-1.5">
            <SearchButton />
            <span className="max-sm:hidden">
              <LanguageSwitch />
            </span>
            <BagLink />
          </div>
        </div>
      </HeaderShell>
      <SearchDialog
        items={searchItems}
        popular={[...categories.map((category) => category.name), t('giftBoxes')]}
      />
    </>
  )
}
