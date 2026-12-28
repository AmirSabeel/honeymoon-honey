'use client'

import { useLocale, useTranslations } from 'next-intl'

import { Link, usePathname } from '@/i18n/navigation'

export function LanguageSwitch() {
  const t = useTranslations('nav')
  const other = useLocale() === 'ar' ? 'en' : 'ar'
  return (
    <Link
      href={usePathname()}
      locale={other}
      lang={other}
      className="grid h-11 place-items-center rounded-full px-3 font-medium transition-colors duration-250 hover:bg-current/10"
    >
      {t('switchLanguage')}
    </Link>
  )
}
