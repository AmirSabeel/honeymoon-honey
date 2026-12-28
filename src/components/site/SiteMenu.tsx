'use client'

import { ChevronRight, Menu, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRef } from 'react'

import { Link } from '@/i18n/navigation'
import { bagPanel, searchPanel } from '@/lib/panels'

import { WhatsAppIcon } from './icons'
import { LanguageSwitch } from './LanguageSwitch'
import { Logo } from './Logo'
import type { NavLink } from './MainNav'
import { Plus } from './Plus'

const row =
  'flex w-full items-center justify-between py-3.5 font-display text-2xl leading-snug text-start'

/** The menu on phones and tablets. */
export function SiteMenu({
  collections,
  links,
  whatsapp,
}: {
  collections: NavLink[]
  links: NavLink[]
  whatsapp?: string
}) {
  const t = useTranslations('nav')
  const footer = useTranslations('footer')
  const dialog = useRef<HTMLDialogElement>(null)
  const close = () => dialog.current?.close()

  return (
    <>
      <button
        type="button"
        aria-label={t('menu')}
        onClick={() => dialog.current?.showModal()}
        className="icon-btn lg:hidden"
      >
        <Menu className="size-5.5" strokeWidth={1.75} aria-hidden />
      </button>
      <dialog
        ref={dialog}
        aria-label={t('menu')}
        // A click on the dialog itself, not its content, is a click on the backdrop.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="drawer start-0 end-auto w-[26rem] max-w-[90vw] [--from:-100%] rtl:[--from:100%]"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-15.5 shrink-0 items-center justify-between bg-forest-deep ps-5 pe-2 text-white">
            <Link href="/" onClick={close}>
              <Logo />
            </Link>
            <button type="button" aria-label={t('close')} onClick={close} className="icon-btn">
              <X className="size-5.5" strokeWidth={1.75} aria-hidden />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-2 pb-6">
            <details open className="fold group border-b border-line">
              <summary className={`${row} list-none [&::-webkit-details-marker]:hidden`}>
                {t('shop')}
                <Plus />
              </summary>
              <ul className="grid grid-cols-2 gap-2.5 pb-5">
                {collections.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={close} className="block">
                      <span className="block aspect-[5/4] overflow-hidden rounded-2xl bg-mist">
                        {item.photo && (
                          <Image
                            src={item.photo.url}
                            alt=""
                            width={item.photo.width}
                            height={item.photo.height}
                            sizes="180px"
                            className="size-full object-cover"
                          />
                        )}
                      </span>
                      <span className="mt-2 block text-sm leading-snug font-medium">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
                <li className="col-span-2">
                  <Link href="/shop" onClick={close} className="btn-soft mt-1.5 w-full">
                    {t('shopAll')}
                  </Link>
                </li>
              </ul>
            </details>
            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link href={link.href} onClick={close} className={row}>
                    {link.label}
                    <ChevronRight
                      className="size-5 text-muted rtl:-scale-x-100"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="shrink-0 border-t border-line px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {whatsapp && (
              <a href={whatsapp} className="btn-whatsapp w-full">
                <WhatsAppIcon className="size-5" />
                {footer('chat')}
              </a>
            )}
            <div className="mt-2 flex items-center justify-between font-medium">
              {(
                [
                  ['search', searchPanel],
                  ['bag', bagPanel],
                ] as const
              ).map(([key, panel]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    close()
                    panel.open()
                  }}
                  className="min-h-11 px-3"
                >
                  {t(key)}
                </button>
              ))}
              <LanguageSwitch />
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
