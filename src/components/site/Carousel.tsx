'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useRef, type ReactNode } from 'react'

export function Carousel({ title, children }: { title: string; children: ReactNode }) {
  const t = useTranslations('home')
  const forward = useLocale() === 'ar' ? -1 : 1
  const list = useRef<HTMLUListElement>(null)

  const scroll = (direction: 1 | -1) => {
    const element = list.current
    if (!element) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollBy({
      left: direction * forward * element.clientWidth * 0.8,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }
  const button =
    'grid size-11 place-items-center rounded-full border border-line bg-white hover:border-ink'

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h2 className="section-title">{title}</h2>
        <div className="flex gap-2">
          <button type="button" aria-label={t('previous')} onClick={() => scroll(-1)} className={button}>
            <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
          </button>
          <button type="button" aria-label={t('next')} onClick={() => scroll(1)} className={button}>
            <ChevronRight className="size-5 rtl:rotate-180" aria-hidden />
          </button>
        </div>
      </div>
      <ul
        ref={list}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto sm:gap-6"
      >
        {children}
      </ul>
    </>
  )
}
