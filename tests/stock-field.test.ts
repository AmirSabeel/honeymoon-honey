import { expect, it } from 'vitest'

import { keepCurrentStock } from '@/hooks/stock-field'

const save = (value: unknown, stockSeen: unknown, current?: unknown) =>
  keepCurrentStock({
    value,
    siblingData: { stock: value, stockSeen },
    previousSiblingDoc: current === undefined ? {} : { id: 'a', stock: current },
  } as unknown as Parameters<typeof keepCurrentStock>[0])

it('keeps the current count when nobody touched the field', () => {
  expect(save(10, 10, 8)).toBe(8)
  expect(save(null, null, 5)).toBe(5)
})

it('moves the current count by what staff changed', () => {
  expect(save(20, 10, 10)).toBe(20)
  expect(save(20, 10, 8)).toBe(18)
  expect(save(0, 10, 8)).toBe(0)
})

it('starts and stops counting', () => {
  expect(save(12, null, null)).toBe(12)
  expect(save(null, 10, 8)).toBe(null)
})

it('takes the count as typed on a new or copied weight', () => {
  expect(save(12, undefined)).toBe(12)
  expect(save(12, 12)).toBe(12)
})
