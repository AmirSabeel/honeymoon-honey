import type { Locale } from '@/i18n/routing'

import type { OrderStatus } from './order-status'
import { internationalPhone, whatsappUrl } from './whatsapp'

interface UpdatedOrder {
  name: string
  phone: string
  email?: string | null
  number?: string | null
  language: Locale
}

const TEXT: Record<Locale, Record<OrderStatus, (name: string, number: string) => string>> = {
  en: {
    new: (name, number) => `Hello ${name}, this is Honeymoon about your order ${number}.`,
    confirmed: (name, number) => `Hello ${name}, your Honeymoon order ${number} is confirmed.`,
    delivered: (name, number) =>
      `Hello ${name}, your Honeymoon order ${number} was delivered. Thank you for ordering from us.`,
    cancelled: (name, number) =>
      `Hello ${name}, your Honeymoon order ${number} was cancelled. Reply to this message if you have a question.`,
  },
  ar: {
    new: (name, number) => `مرحبًا ${name}، معك شهر العسل بخصوص طلبك ${number}.`,
    confirmed: (name, number) => `مرحبًا ${name}، تم تأكيد طلبك ${number} من شهر العسل.`,
    delivered: (name, number) =>
      `مرحبًا ${name}، تم توصيل طلبك ${number} من شهر العسل. شكرًا لطلبك منا.`,
    cancelled: (name, number) =>
      `مرحبًا ${name}، تم إلغاء طلبك ${number} من شهر العسل. إذا كان لديك سؤال، رد على هذه الرسالة.`,
  },
}

const TRACK = { en: 'Track your order:', ar: 'تابع طلبك:' }
const SUBJECT = { en: 'Your Honeymoon order', ar: 'طلبك من شهر العسل' }

/** Links that open WhatsApp or the staff member's email app with the update already written. */
export function orderUpdateLinks(order: UpdatedOrder, status: OrderStatus, siteUrl: string) {
  const { language } = order
  const number = order.number ?? ''
  const text = TEXT[language][status](order.name, number)
  const trackUrl = `${siteUrl}/${language}/track?${new URLSearchParams({ order: number })}`
  const message = status === 'confirmed' && number ? `${text}\n${TRACK[language]} ${trackUrl}` : text
  const subject = `${SUBJECT[language]} ${number}`.trim()

  return {
    whatsapp: whatsappUrl(internationalPhone(order.phone), message),
    email: order.email
      ? `mailto:${encodeURIComponent(order.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
      : undefined,
  }
}
