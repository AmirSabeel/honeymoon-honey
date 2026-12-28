import { describe, expect, it } from 'vitest'

import { settings } from '@/seed/content'
import { orderUpdateLinks } from '@/lib/order-updates'
import { buildOrderMessage, whatsappUrl, type OrderDetails } from '@/lib/whatsapp'

const order: OrderDetails = {
  lines: [
    { name: 'Sidr Honey', detail: '500g', quantity: 2, lineTotal: 310 },
    { name: 'Honey Trio Box', detail: '250g', quantity: 1, lineTotal: 1150 },
  ],
  total: 1460,
  name: 'Aisha',
  phone: '55551234',
}

describe('buildOrderMessage', () => {
  it('lists items, weights, quantities, total and contact details', () => {
    expect(buildOrderMessage(settings.orderTemplate.en, order, 'en')).toBe(
      [
        '*New order for Honeymoon*',
        '',
        '2 × Sidr Honey (500g): QAR\u00a0310',
        '1 × Honey Trio Box (250g): QAR\u00a01,150',
        '',
        '*Total: QAR\u00a01,460*',
        '',
        'Name: Aisha',
        'Phone: 55551234',
        '',
        'Please confirm my order and delivery time.',
      ].join('\n'),
    )
  })

  it('uses Arabic currency and keeps the text direction in the Arabic message', () => {
    const message = buildOrderMessage(
      settings.orderTemplate.ar,
      { ...order, phone: '+97455551234' },
      'ar',
    )
    expect(message).toContain('*الإجمالي: 1,460\u00a0ر.ق*')
    expect(message).toContain('\u200f2 × ')
    expect(message).toContain('\u200e+97455551234')
  })

  it('includes the note only when there is one', () => {
    const message = buildOrderMessage(settings.orderTemplate.en, { ...order, note: 'Lusail' }, 'en')
    expect(message).toContain('Note: Lusail')
    expect(buildOrderMessage(settings.orderTemplate.en, order, 'en')).not.toContain('Note')
  })

  it('shows the order number, also in a template without a place for it', () => {
    const numbered = { ...order, number: 'HM-1042' }
    expect(buildOrderMessage(settings.orderTemplate.en, numbered, 'en')).toContain(
      'Order number: HM-1042',
    )
    expect(buildOrderMessage('Hello {{name}}', numbered, 'en')).toBe('HM-1042\nHello Aisha')
  })

  it('does not expand placeholders typed by the customer', () => {
    const message = buildOrderMessage('{{name}} {{total}}', { ...order, name: '{{total}} $&' }, 'en')
    expect(message).toBe('{{total}} $& QAR\u00a01,460')
  })
})

it('encodes the message in the WhatsApp link', () => {
  expect(whatsappUrl('97400000000', 'a & b\nعسل')).toBe(
    `https://wa.me/97400000000?text=${encodeURIComponent('a & b\nعسل')}`,
  )
})

describe('orderUpdateLinks', () => {
  const customer = { name: 'Aisha', phone: '55551234', number: 'HM-1042', language: 'en' } as const
  const site = 'https://example.com'

  it('adds the Qatar code to a local customer number only', () => {
    const link = (phone: string) => orderUpdateLinks({ ...customer, phone }, 'new', site).whatsapp
    expect(link('55551234')).toContain('wa.me/97455551234?')
    expect(link('+97455551234')).toContain('wa.me/97455551234?')
    expect(link('00919605000000')).toContain('wa.me/919605000000?')
  })

  it('says what happened, with a tracking link on confirmation', () => {
    const text = (status: 'confirmed' | 'cancelled') =>
      new URL(orderUpdateLinks(customer, status, site).whatsapp).searchParams.get('text')
    expect(text('confirmed')).toContain('HM-1042 is confirmed')
    expect(text('confirmed')).toContain('https://example.com/en/track?order=HM-1042')
    expect(text('cancelled')).toContain('was cancelled')
  })

  it('offers email only when the customer gave one', () => {
    expect(orderUpdateLinks(customer, 'delivered', site).email).toBeUndefined()
    expect(
      orderUpdateLinks({ ...customer, email: 'a@example.com' }, 'delivered', site).email,
    ).toMatch(/^mailto:a%40example\.com\?subject=/)
  })
})
