import type { Locale } from '@/i18n/routing'
import { getSettings } from '@/lib/catalog'
import { whatsappUrl } from '@/lib/whatsapp'

import { ChatLink } from './ChatLink'

export async function WhatsAppButton({ locale }: { locale: Locale }) {
  const { whatsappNumber } = await getSettings(locale)
  return whatsappNumber ? <ChatLink href={whatsappUrl(whatsappNumber)} /> : null
}
