import { describe, expect, it } from 'vitest'

import { settings } from '@/seed/content'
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
        'Hello Honeymoon, I would like to order:',
        '',
        '1. Sidr Honey (500g) x 2: QAR\u00a0310',
        '2. Honey Trio Box (250g) x 1: QAR\u00a01,150',
        '',
        'Total: QAR\u00a01,460',
        '',
        'Name: Aisha',
        'Phone: 55551234',
      ].join('\n'),
    )
  })

  it('uses Arabic currency in the Arabic message', () => {
    expect(buildOrderMessage(settings.orderTemplate.ar, order, 'ar')).toContain('1,460\u00a0ر.ق')
  })

  it('includes the note only when there is one', () => {
    const message = buildOrderMessage(settings.orderTemplate.en, { ...order, note: 'Lusail' }, 'en')
    expect(message).toContain('Note: Lusail')
    expect(buildOrderMessage(settings.orderTemplate.en, order, 'en')).not.toContain('Note')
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
