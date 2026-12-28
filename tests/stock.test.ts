import { describe, expect, it } from 'vitest'

import { formatOrderNumber, parseOrderNumber } from '@/lib/order-number'
import { isAvailable, mergeUnits, takeFromLevels } from '@/lib/stock'

const jar = (product: number, grams: number, quantity = 1) => ({ product, grams, quantity })

describe('isAvailable', () => {
  it('sells a weight that is not counted, and stops a counted one at 0', () => {
    expect(isAvailable({ inStock: true, stock: null })).toBe(true)
    expect(isAvailable({ inStock: true, stock: 1 })).toBe(true)
    expect(isAvailable({ inStock: true, stock: 0 })).toBe(false)
  })

  it('lets staff switch a weight off while jars are left', () => {
    expect(isAvailable({ inStock: false, stock: 9 })).toBe(false)
  })

  it('needs enough jars for a gift box', () => {
    expect(isAvailable({ inStock: true, stock: 1 }, 2)).toBe(false)
  })
})

describe('mergeUnits', () => {
  it('adds up the same weight', () => {
    expect(mergeUnits([jar(2, 500), jar(1, 250), jar(2, 500, 3)])).toEqual([
      jar(1, 250),
      jar(2, 500, 4),
    ])
  })
})

describe('takeFromLevels', () => {
  it('gives what is left, then nothing', () => {
    const levels = new Map([['1:250', 3]])
    expect(takeFromLevels(levels, [jar(1, 250)], 2)).toBe(2)
    expect(takeFromLevels(levels, [jar(1, 250)], 2)).toBe(1)
    expect(takeFromLevels(levels, [jar(1, 250)], 1)).toBe(0)
  })

  it('counts gift boxes by the jars inside', () => {
    const levels = new Map([['1:250', 5]])
    expect(takeFromLevels(levels, [jar(1, 250), jar(1, 250), jar(2, 500)], 4)).toBe(2)
    expect(levels.get('1:250')).toBe(1)
  })

  it('does not limit weights that are not counted', () => {
    expect(takeFromLevels(new Map(), [jar(1, 250)], 99)).toBe(99)
  })
})

describe('order numbers', () => {
  it('reads a number however the customer types it', () => {
    for (const typed of ['HM-1042', 'hm1042', ' 1042 ', '#1042', 'HM - ١٠٤٢']) {
      expect(parseOrderNumber(typed)).toBe('HM-1042')
    }
  })

  it('refuses anything else', () => {
    for (const typed of ['', '42', 'HM-', 'HM-10a2']) expect(parseOrderNumber(typed)).toBeUndefined()
  })

  it('reads back its own format', () => {
    expect(parseOrderNumber(formatOrderNumber(7))).toBe('HM-1007')
  })
})
