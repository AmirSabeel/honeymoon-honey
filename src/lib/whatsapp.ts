import type { Locale } from '@/i18n/routing'

import { formatPrice } from './format'

export const REQUIRED_PLACEHOLDERS = ['{{items}}', '{{total}}', '{{name}}', '{{phone}}'] as const

export interface OrderLine {
  name: string
  /** Weight, or a gift box's contents. */
  detail: string
  quantity: number
  lineTotal: number
}

export interface OrderDetails {
  /** Missing when the order could not be saved. */
  number?: string
  lines: OrderLine[]
  total: number
  name: string
  phone: string
  note?: string
}

export function buildOrderMessage(template: string, order: OrderDetails, locale: Locale): string {
  // Invisible marks that keep Arabic lines right to left, and the plus sign before the phone number.
  const [lineMark, phoneMark] = locale === 'ar' ? ['\u200f', '\u200e'] : ['', '']

  const items = order.lines
    .map(
      (line) =>
        `${lineMark}${line.quantity} × ${line.name} (${line.detail}): ${formatPrice(line.lineTotal, locale)}`,
    )
    .join('\n')

  // Templates written before orders had numbers still show it, on the first line.
  const text = template.includes('{{order}}') ? template : `{{order}}\n${template}`

  const values: Record<string, string> = {
    order: order.number ?? '',
    items,
    total: formatPrice(order.total, locale),
    name: order.name,
    phone: phoneMark + order.phone,
    note: order.note ?? '',
  }

  return (
    text
      .split('\n')
      // Drop the whole line when there is no note or number to show.
      .filter((line) => order.note || !line.includes('{{note}}'))
      .filter((line) => order.number || !line.includes('{{order}}'))
      .join('\n')
      // One pass, so text typed by the customer is never expanded as a placeholder.
      .replace(/\{\{(\w+)\}\}/g, (match, key: string) => values[key] ?? match)
      .trim()
  )
}

export function whatsappUrl(number: string, message?: string): string {
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${number}${query}`
}

const QATAR_CODE = '974'

/** Digits with the country code. Numbers in Qatar have 8, and customers usually leave the code out. */
export function internationalPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '').replace(/^00/, '')
  return digits.length === 8 ? QATAR_CODE + digits : digits
}

/** Opens a chat with the customer, in the language they ordered in. */
export function customerWhatsappUrl(order: {
  name: string
  phone: string
  number?: string | null
  language: Locale
}): string {
  const number = order.number ?? ''
  const message =
    order.language === 'ar'
      ? `مرحبًا ${order.name}، معك شهر العسل بخصوص طلبك ${number}`
      : `Hello ${order.name}, this is Honeymoon about your order ${number}`
  return whatsappUrl(internationalPhone(order.phone), message.trim())
}
