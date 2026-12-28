'use client'

import { Search, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { Link, useRouter } from '@/i18n/navigation'
import { searchPanel } from '@/lib/panels'
import { searchItems, type SearchItem } from '@/lib/search'

const SUGGESTIONS = 4

/** Drops down from the top of the page. Results update while typing. */
export function SearchDialog({ items, popular }: { items: SearchItem[]; popular: string[] }) {
  const t = useTranslations('search')
  const nav = useTranslations('nav')
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const searching = query.trim() !== ''
  const results = searchItems(items, query)
  const shown = searching && results.length > 0 ? results : items.slice(0, SUGGESTIONS)
  const close = () => dialog.current?.close()

  useEffect(
    () =>
      searchPanel.onOpen(() => {
        if (!dialog.current?.open) dialog.current?.showModal()
      }),
    [],
  )

  return (
    <dialog
      ref={dialog}
      aria-label={nav('search')}
      onClose={() => setQuery('')}
      onClick={(event) => event.target === event.currentTarget && close()}
      className="top-sheet"
    >
      <div className="wrap pt-5 pb-8 lg:pt-7 lg:pb-9">
        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault()
            const first = results[0]
            if (!first) return
            close()
            router.push(first.href)
          }}
          className="flex items-center gap-3 border-b border-ink lg:gap-5"
        >
          <Search className="size-6 shrink-0" strokeWidth={1.5} aria-hidden />
          <input
            ref={input}
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            enterKeyHint="search"
            autoComplete="off"
            aria-label={nav('search')}
            placeholder={t('placeholder')}
            className="h-16 min-w-0 flex-1 bg-transparent font-display text-2xl outline-none placeholder:text-muted lg:text-3xl"
          />
          <button type="button" aria-label={nav('close')} onClick={close} className="icon-btn">
            <X className="size-6" strokeWidth={1.5} aria-hidden />
          </button>
        </form>

        <p role="status" className="sr-only">
          {searching && t('count', { count: results.length })}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2 lg:mt-8">
          <h2 className="me-2 font-sans text-[0.9375rem] text-muted">{t('popular')}</h2>
          {popular.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                setQuery(name)
                input.current?.focus()
              }}
              className="min-h-11 rounded-full bg-mist px-4 transition-colors duration-250 hover:bg-line"
            >
              {name}
            </button>
          ))}
        </div>

        {searching && results.length === 0 && (
          <p className="mt-8 font-display text-2xl">{t('none', { query: query.trim() })}</p>
        )}
        {(!searching || results.length === 0) && (
          <h2 className="mt-8 font-sans text-[0.9375rem] text-muted">{t('suggested')}</h2>
        )}
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={close}
                className="flex h-full items-center gap-4 rounded-card bg-mist p-3 transition-colors duration-250 hover:bg-line"
              >
                <span className="block size-19 shrink-0 rounded-xl">
                  {item.photo && (
                    <Image
                      src={item.photo.url}
                      alt=""
                      width={item.photo.width}
                      height={item.photo.height}
                      sizes="76px"
                      className="size-full object-contain mix-blend-multiply"
                    />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block leading-snug font-medium">{item.name}</span>
                  <span className="mt-1 block text-sm leading-snug text-muted">{item.detail}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}
