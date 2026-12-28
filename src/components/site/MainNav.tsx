'use client'

import { ChevronDown } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useRef, useState, type PointerEvent } from 'react'

import { Link } from '@/i18n/navigation'
import type { Photo } from '@/lib/catalog'

import { ArrowLink } from './ArrowLink'

export interface NavLink {
  href: string
  label: string
  photo?: Photo
}

const CLOSE_DELAY = 180
const topLink =
  'flex h-9 items-center gap-1.5 rounded-full px-3 font-medium transition-colors duration-250'

/** The links on the left of the header. The first opens a wide panel under the bar. */
export function MainNav({
  collections,
  honeys,
  story,
  gifts,
}: {
  collections: NavLink[]
  honeys: NavLink[]
  story: NavLink
  gifts?: { href: string; title: string; photo?: Photo }
}) {
  const t = useTranslations('nav')
  const [open, setOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      nav.current?.querySelector('button')?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <nav
      ref={nav}
      aria-label={t('main')}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close()
      }}
      className="-ms-3 h-full max-lg:hidden"
    >
      <ul className="flex h-full items-center xl:gap-1">
        <li
          className="flex h-full items-center"
          onPointerEnter={(event: PointerEvent) => {
            if (event.pointerType !== 'mouse') return
            clearTimeout(timer.current)
            setOpen(true)
          }}
          onPointerLeave={(event: PointerEvent) => {
            if (event.pointerType !== 'mouse') return
            timer.current = setTimeout(close, CLOSE_DELAY)
          }}
        >
          <button
            type="button"
            aria-expanded={open}
            aria-controls="shop-menu"
            onClick={(event) => {
              // The mouse has already opened it by hovering, so a click must not close it again.
              const byMouse = (event.nativeEvent as globalThis.PointerEvent).pointerType === 'mouse'
              setOpen(!open || byMouse)
            }}
            className={`${topLink} aria-expanded:bg-honey aria-expanded:text-ink`}
          >
            {t('shop')}
            <ChevronDown
              aria-hidden
              className={`size-4 transition-transform duration-350 ease-out-soft ${open ? 'rotate-180' : ''}`}
            />
          </button>
          <div
            id="shop-menu"
            data-mega
            data-open={open || undefined}
            className="absolute inset-x-0 top-full hidden -translate-y-2 overflow-hidden rounded-b-[0.625rem] bg-white text-ink opacity-0 transition-all transition-discrete duration-350 ease-out-soft data-open:block data-open:translate-y-0 data-open:opacity-100 starting:data-open:-translate-y-2 starting:data-open:opacity-0"
          >
            <div className="mx-auto grid max-w-page grid-cols-[13rem_1fr_minmax(0,21rem)]">
              <ul className="border-e border-line py-5 ps-7 pe-5">
                {[{ href: '/shop', label: t('shopAll') }, ...collections].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      className="inline-block py-1.5 font-display text-lg leading-snug decoration-1 underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="grid auto-rows-min gap-x-5 gap-y-2 p-5 xl:grid-cols-2">
                {honeys.map((honey) => (
                  <li key={honey.href}>
                    <Link
                      href={honey.href}
                      onClick={close}
                      className="group/item flex items-center gap-3 decoration-1 underline-offset-4 hover:underline"
                    >
                      <span className="block size-14 shrink-0 rounded-[0.625rem] bg-mist p-1">
                        {honey.photo && (
                          <Image
                            src={honey.photo.url}
                            alt=""
                            width={honey.photo.width}
                            height={honey.photo.height}
                            sizes="56px"
                            className="size-full object-contain mix-blend-multiply"
                          />
                        )}
                      </span>
                      {honey.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {gifts && (
                <div className="p-5 ps-0">
                  <div className="relative flex h-full min-h-50 flex-col items-start justify-end overflow-hidden rounded-card p-5 text-white">
                    {gifts.photo && (
                      <Image
                        src={gifts.photo.url}
                        alt=""
                        fill
                        sizes="336px"
                        className="object-cover"
                      />
                    )}
                    <span className="absolute inset-0 bg-linear-to-t from-forest-deep/90 via-forest-deep/45 to-forest-deep/10" />
                    <p className="relative max-w-60 font-display text-[1.375rem] leading-tight rtl:leading-snug">
                      {gifts.title}
                    </p>
                    <ArrowLink href={gifts.href} onClick={close} className="relative mt-4">
                      {t('giftBoxes')}
                    </ArrowLink>
                  </div>
                </div>
              )}
            </div>
          </div>
        </li>
        {[{ href: '/gift-boxes', label: t('giftBoxes') }, story].map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={`${topLink} whitespace-nowrap hover:bg-white/10`}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
