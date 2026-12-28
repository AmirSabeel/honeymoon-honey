'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Children, useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * A row that scrolls sideways, with a progress line and arrows when not everything fits.
 * It runs past the page margin, so the next item shows. Set the item width with `itemClass`.
 */
export function Carousel({
  label,
  itemClass,
  children,
}: {
  label?: string
  itemClass: string
  children: ReactNode
}) {
  const t = useTranslations('carousel')
  const track = useRef<HTMLUListElement>(null)
  // Shares of the full row: how far it has scrolled, and how much of it is visible.
  const [view, setView] = useState({ start: 0, size: 0.5 })

  const measure = () => {
    const element = track.current
    if (!element || element.scrollWidth === 0) return
    // Right-to-left rows count their scroll position below zero.
    setView({
      start: Math.abs(element.scrollLeft) / element.scrollWidth,
      size: element.clientWidth / element.scrollWidth,
    })
  }

  useEffect(() => {
    const observer = new ResizeObserver(measure)
    if (track.current) observer.observe(track.current)
    return () => observer.disconnect()
  }, [])

  const move = (direction: 1 | -1) => {
    const element = track.current
    const item = element?.firstElementChild
    if (!element || !item) return
    const sign = getComputedStyle(element).direction === 'rtl' ? -1 : 1
    const step = Math.max(item.clientWidth, element.clientWidth - item.clientWidth)
    element.scrollBy({ left: step * direction * sign, behavior: 'smooth' })
  }

  const fits = view.size > 0.995
  return (
    <div role={label ? 'group' : undefined} aria-label={label}>
      <ul
        ref={track}
        onScroll={measure}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-2.5 overflow-x-auto overscroll-x-contain px-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-12.5 lg:scroll-px-12.5 lg:px-12.5"
      >
        {Children.map(children, (child) => (
          <li className={`shrink-0 snap-start ${itemClass}`}>{child}</li>
        ))}
      </ul>
      <div className={`mt-6 flex items-center justify-between lg:mt-8 ${fits ? 'hidden' : ''}`}>
        <span aria-hidden className="relative h-0.5 w-40 overflow-hidden bg-line lg:w-62.5">
          <span
            className="absolute inset-y-0 bg-ink"
            style={{ insetInlineStart: `${view.start * 100}%`, width: `${view.size * 100}%` }}
          />
        </span>
        <span className="flex gap-2">
          <button
            type="button"
            aria-label={t('previous')}
            disabled={view.start <= 0.005}
            onClick={() => move(-1)}
            className="arrow-btn"
          >
            <ChevronLeft className="size-5 rtl:-scale-x-100" strokeWidth={1.75} aria-hidden />
          </button>
          <button
            type="button"
            aria-label={t('next')}
            disabled={view.start + view.size >= 0.995}
            onClick={() => move(1)}
            className="arrow-btn"
          >
            <ChevronRight className="size-5 rtl:-scale-x-100" strokeWidth={1.75} aria-hidden />
          </button>
        </span>
      </div>
    </div>
  )
}
