import { getTranslations } from 'next-intl/server'

import type { Locale } from '@/i18n/routing'
import { getSettings } from '@/lib/catalog'
import { whatsappUrl } from '@/lib/whatsapp'

import { WhatsAppIcon } from './icons'

export async function WhatsAppButton({ locale }: { locale: Locale }) {
  const [settings, t] = await Promise.all([getSettings(locale), getTranslations('footer')])
  if (!settings.whatsappNumber) return null
  return (
    <a
      href={whatsappUrl(settings.whatsappNumber)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('chat')}
      className="fixed end-4 bottom-4 z-30 grid [body:has([data-checkout])_&]:hidden size-14 place-items-center rounded-full bg-leaf text-white shadow-lg transition-colors hover:bg-leaf-deep sm:end-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
