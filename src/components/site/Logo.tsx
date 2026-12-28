import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'

const wordmarks = {
  en: { src: '/brand/wordmark-en.svg', width: 1589, height: 259 },
  ar: { src: '/brand/wordmark-ar.svg', width: 1588, height: 286 },
}

/** The shop name in the lettering of the logo, in the language of the page. */
export function Logo() {
  const t = useTranslations('site')
  const locale = useLocale()
  return (
    <Image
      {...wordmarks[locale]}
      alt={t('name')}
      loading="eager"
      className="h-auto w-26 max-[22rem]:w-24 lg:w-32"
    />
  )
}
