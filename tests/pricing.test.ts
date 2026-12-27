import { describe, expect, it } from 'vitest'

import { formatPrice, formatWeight } from '@/lib/format'
import { isOfferActive, resolvePrice } from '@/lib/pricing'

const now = Date.parse('2027-01-01T00:00:00Z')

describe('isOfferActive', () => {
  it.each([
    [undefined, false],
    [{ enabled: false, endsAt: '2027-02-01T00:00:00Z' }, false],
    [{ enabled: true, endsAt: null }, true],
    [{ enabled: true, endsAt: '2027-01-01T00:00:01Z' }, true],
    [{ enabled: true, endsAt: '2027-01-01T00:00:00Z' }, false],
  ])('%o is %s', (offer, expected) => {
    expect(isOfferActive(offer, now)).toBe(expected)
  })
})

describe('resolvePrice', () => {
  it('uses the sale price only while the offer is on', () => {
    const source = { price: 100, salePrice: 80 }
    expect(resolvePrice(source, true)).toEqual({ amount: 80, was: 100, discountPercent: 20 })
    expect(resolvePrice(source, false)).toEqual({ amount: 100 })
  })

  it('ignores a sale price that is not a discount', () => {
    expect(resolvePrice({ price: 100, salePrice: 100 }, true)).toEqual({ amount: 100 })
    expect(resolvePrice({ price: 100, salePrice: null }, true)).toEqual({ amount: 100 })
  })
})

it('formats weights and prices per language', () => {
  expect(formatWeight(850, 'en')).toBe('850g')
  expect(formatWeight(1000, 'en')).toBe('1kg')
  expect(formatWeight(1500, 'ar')).toBe('1.5\u00a0كجم')
  expect(formatPrice(1250.5, 'en')).toBe('QAR\u00a01,250.5')
})
