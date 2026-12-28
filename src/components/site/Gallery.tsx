'use client'

import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRef, useState, type RefObject } from 'react'

import type { Photo } from '@/lib/catalog'

/**
 * Large photos in a row that can be swiped, with small ones to jump to. A click opens the photo
 * full screen. Give it a new key to go back to the first photo.
 */
export function Gallery({ photos }: { photos: Photo[] }) {
  const t = useTranslations('product')
  const track = useRef<HTMLUListElement>(null)
  const zoom = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState(0)

  function show(index: number) {
    const element = track.current
    const target = element?.children[index]
    if (!element || !target) return
    const distance = target.getBoundingClientRect().left - element.getBoundingClientRect().left
    element.scrollBy({ left: distance, behavior: 'smooth' })
  }

  return (
    <div className="fade-in flex flex-col gap-2.5 lg:flex-row-reverse">
      <div className="relative min-w-0 flex-1">
        <ul
          ref={track}
          onScroll={({ currentTarget }) =>
            setCurrent(Math.round(Math.abs(currentTarget.scrollLeft) / currentTarget.clientWidth))
          }
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-card bg-mist"
        >
          {photos.map((photo, index) => (
            <li key={photo.url} className="w-full shrink-0 snap-center">
              <button
                type="button"
                tabIndex={index === current ? 0 : -1}
                aria-label={`${t('zoom')}: ${photo.alt}`}
                onClick={() => zoom.current?.showModal()}
                className="block aspect-[9/10] w-full cursor-zoom-in"
              >
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 490px, 100vw"
                  preload={index === 0}
                  className="size-full object-cover object-bottom mix-blend-multiply"
                />
              </button>
            </li>
          ))}
        </ul>
        <span
          aria-hidden
          className="pointer-events-none absolute end-4 top-4 grid size-11 place-items-center rounded-full bg-white"
        >
          <ZoomIn className="size-5" strokeWidth={1.5} />
        </span>
        {photos.length > 1 && (
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5 lg:hidden"
          >
            {photos.map((photo, index) => (
              <span
                key={photo.url}
                className={`h-1.5 rounded-full transition-all duration-350 ${index === current ? 'w-5 bg-ink' : 'w-1.5 bg-ink/25'}`}
              />
            ))}
          </span>
        )}
      </div>

      {photos.length > 1 && (
        <ul className="no-scrollbar flex gap-2.5 overflow-x-auto lg:w-18 lg:shrink-0 lg:flex-col">
          {photos.map((photo, index) => (
            <li key={photo.url} className="shrink-0">
              <button
                type="button"
                aria-label={t('photo', { number: index + 1 })}
                aria-pressed={index === current}
                onClick={() => show(index)}
                className="block size-18 overflow-hidden rounded-[0.625rem] border border-transparent bg-mist transition-colors duration-250 hover:border-ink/40 aria-pressed:border-ink lg:h-20"
              >
                <Image
                  src={photo.url}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  sizes="96px"
                  className="size-full object-cover mix-blend-multiply"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <PhotoZoom
        dialog={zoom}
        photo={photos[current]}
        onPrevious={current > 0 ? () => show(current - 1) : undefined}
        onNext={current < photos.length - 1 ? () => show(current + 1) : undefined}
      />
    </div>
  )
}

/** The photo on the whole screen. A second click makes it larger, and then it can be scrolled. */
function PhotoZoom({
  dialog,
  photo,
  onPrevious,
  onNext,
}: {
  dialog: RefObject<HTMLDialogElement | null>
  photo?: Photo
  onPrevious?: () => void
  onNext?: () => void
}) {
  const t = useTranslations()
  const [large, setLarge] = useState(false)
  if (!photo) return null
  const arrows = [
    { label: t('carousel.previous'), go: onPrevious, Icon: ChevronLeft },
    { label: t('carousel.next'), go: onNext, Icon: ChevronRight },
  ]
  return (
    <dialog
      ref={dialog}
      aria-label={photo.alt}
      onClose={() => setLarge(false)}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-white text-ink"
    >
      <div className="size-full overflow-auto">
        <button
          type="button"
          aria-label={t('product.zoom')}
          aria-pressed={large}
          onClick={() => setLarge(!large)}
          className={`mx-auto block ${large ? 'w-[max(100%,75rem)] cursor-zoom-out' : 'size-full cursor-zoom-in'}`}
        >
          <Image
            key={photo.url}
            src={photo.url}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={large ? '1600px' : '100vw'}
            className={`fade-in w-full ${large ? 'mx-auto max-w-400' : 'h-full object-contain'}`}
          />
        </button>
      </div>
      <button
        type="button"
        aria-label={t('nav.close')}
        onClick={() => dialog.current?.close()}
        className="icon-btn fixed end-4 top-4 bg-mist"
      >
        <X className="size-5" strokeWidth={1.75} aria-hidden />
      </button>
      {(onPrevious || onNext) && (
        <div className="fixed inset-x-0 bottom-6 flex justify-center gap-2">
          {arrows.map(({ label, go, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={!go}
              onClick={() => {
                setLarge(false)
                go?.()
              }}
              className="arrow-btn bg-white"
            >
              <Icon className="size-5 rtl:-scale-x-100" strokeWidth={1.75} aria-hidden />
            </button>
          ))}
        </div>
      )}
    </dialog>
  )
}
