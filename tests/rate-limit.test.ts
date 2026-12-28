import { expect, it } from 'vitest'

import { rateLimiter } from '@/lib/rate-limit'

it('limits each key separately and starts again after the window', () => {
  let time = 0
  const allow = rateLimiter(2, 1000, () => time)
  expect([allow('a'), allow('a'), allow('a'), allow('b')]).toEqual([true, true, false, true])
  time = 1000
  expect(allow('a')).toBe(true)
})
