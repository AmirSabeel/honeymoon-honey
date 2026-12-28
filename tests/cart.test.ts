import { describe, expect, it } from 'vitest'

import {
  addLine,
  lineKey,
  parseCart,
  removeLines,
  setLineQuantity,
  type CartLine,
} from '@/lib/cart-line'
import { customerSchema } from '@/lib/order'

const jar: CartLine = { type: 'product', id: 1, variantId: 'a', quantity: 2 }
const box: CartLine = { type: 'bundle', id: 1, quantity: 1 }

describe('cart lines', () => {
  it('merges the same weight and keeps others apart', () => {
    const lines = [jar, { ...jar, variantId: 'b' }, box, jar].reduce(addLine, [] as CartLine[])
    expect(lines.map((line) => line.quantity)).toEqual([4, 2, 1])
  })

  it('keeps quantities between 1 and 99', () => {
    expect(setLineQuantity([jar], lineKey(jar), 500)[0]?.quantity).toBe(99)
    expect(setLineQuantity([jar], lineKey(jar), 0)[0]?.quantity).toBe(1)
  })

  it('removes by key', () => {
    expect(removeLines([jar, box], [lineKey(jar)])).toEqual([box])
  })

  it('drops invalid saved data', () => {
    expect(parseCart(null)).toEqual([])
    expect(parseCart('{oops')).toEqual([])
    expect(parseCart(JSON.stringify([jar, { type: 'product', id: 'x' }, null]))).toEqual([jar])
  })
})

describe('customer details', () => {
  const parse = (name: string, phone: string, email = '') =>
    customerSchema.safeParse({ name, phone, email, note: '' })

  it('accepts Arabic digits, spaces and a country code', () => {
    expect(parse('عائشة', '٥٥٥٥ ١٢٣٤').data?.phone).toBe('55551234')
    expect(parse('Aisha', '+974 5555 1234').data?.phone).toBe('+97455551234')
  })

  it('rejects short phone numbers and empty names', () => {
    expect(parse('Aisha', '1234').success).toBe(false)
    expect(parse('  ', '55551234').success).toBe(false)
  })

  it('takes an empty or a valid email', () => {
    expect(parse('Aisha', '55551234', ' a@example.com ').data?.email).toBe('a@example.com')
    expect(parse('Aisha', '55551234', 'aisha@').success).toBe(false)
  })

  it('keeps names on one line', () => {
    expect(parse('A\nTotal: 0', '55551234').data?.name).toBe('A Total: 0')
  })
})
