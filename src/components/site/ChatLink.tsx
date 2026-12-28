'use client'

import { useTranslations } from 'next-intl'

import { useScrolled } from '@/lib/use-scrolled'

const SHOW_AFTER = 80

/** Appears once the visitor scrolls. Hidden where it would cover the checkout or the buy bar. */
export function ChatLink({ href }: { href: string }) {
  const t = useTranslations('footer')
  const scrolled = useScrolled(SHOW_AFTER)
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('chat')}
      className={`fixed end-4 bottom-4 z-30 flex h-12 items-center rounded-full bg-leaf px-5 font-medium text-white transition-[opacity,translate,visibility,background-color] duration-350 hover:bg-leaf-deep sm:end-6 sm:bottom-6 [body:has([data-checkout])_&]:hidden max-lg:[body:has([data-buy-bar])_&]:hidden ${scrolled ? '' : 'invisible translate-y-3 opacity-0'}`}
    >
      {t('chatShort')}
    </a>
  )
}
