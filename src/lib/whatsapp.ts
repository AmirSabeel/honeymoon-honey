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
  lines: OrderLine[]
  total: number
  name: string
  phone: string
  note?: string
}

export function buildOrderMessage(template: string, order: OrderDetails, locale: Locale): string {
  const items = order.lines
    .map(
      (line, index) =>
        `${index + 1}. ${line.name} (${line.detail}) x ${line.quantity}: ${formatPrice(line.lineTotal, locale)}`,
    )
    .join('\n')

  const values: Record<string, string> = {
    items,
    total: formatPrice(order.total, locale),
    name: order.name,
    phone: order.phone,
    note: order.note ?? '',
  }

  return (
    template
      .split('\n')
      // Drop the note line entirely when the customer left it empty.
      .filter((line) => order.note || !line.includes('{{note}}'))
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
