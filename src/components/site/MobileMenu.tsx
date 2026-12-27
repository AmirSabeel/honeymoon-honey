'use client'

import { Menu, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRef } from 'react'

import { Link } from '@/i18n/navigation'

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const t = useTranslations('nav')
  const dialog = useRef<HTMLDialogElement>(null)
  const close = () => dialog.current?.close()

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={t('menu')}
        onClick={() => dialog.current?.showModal()}
        className="grid size-11 place-items-center rounded-full hover:bg-sand"
      >
        <Menu className="size-6" aria-hidden />
      </button>
      <dialog
        ref={dialog}
        aria-label={t('menu')}
        // A click on the dialog itself, not its content, is a click on the backdrop.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="ms-0 me-auto h-dvh max-h-none w-80 max-w-[85vw] bg-white backdrop:bg-ink/50"
      >
        <div className="flex h-full flex-col p-4">
          <button
            type="button"
            aria-label={t('close')}
            onClick={close}
            className="grid size-11 place-items-center rounded-full hover:bg-sand"
          >
            <X className="size-6" aria-hidden />
          </button>
          <ul className="mt-4 divide-y divide-line">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} className="block px-3 py-4 font-medium">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </div>
  )
}
