'use client'

import { Search } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { searchPanel } from '@/lib/panels'

export function SearchButton() {
  const t = useTranslations()
  return (
    <button
      type="button"
      aria-label={t('nav.search')}
      onClick={() => searchPanel.open()}
      className="flex h-11 min-w-11 items-center justify-center gap-6 rounded-full transition-colors duration-250 hover:bg-white/10 xl:ps-4 xl:pe-3"
    >
      <span aria-hidden className="text-white/70 max-xl:hidden">
        {t('search.prompt')}
      </span>
      <Search className="size-5" strokeWidth={1.75} aria-hidden />
    </button>
  )
}
