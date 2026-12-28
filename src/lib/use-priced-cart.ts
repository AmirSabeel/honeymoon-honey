'use client'

import { useLocale } from 'next-intl'
import { useEffect, useState } from 'react'

import { getPricedCart } from '@/app/(site)/actions'

import type { PricedCart } from './cart'
import { lineKey } from './cart-line'
import { cart, useCartLines } from './cart-store'

/** The saved bag with prices from the server. Nothing is fetched while `enabled` is false. */
export function usePricedCart(enabled = true) {
  const locale = useLocale()
  const lines = useCartLines()
  const [priced, setPriced] = useState<PricedCart>()
  const [refresh, setRefresh] = useState(0)
  const [problem, setProblem] = useState<'removed' | 'limited' | 'failed'>()

  useEffect(() => {
    if (!enabled || !lines || lines.length === 0) return
    let current = true
    getPricedCart(lines, locale).then(
      (result) => {
        if (!current) return
        setPriced(result)
        if (result.unavailable.length > 0) {
          cart.remove(...result.unavailable)
          setProblem('removed')
        } else if (result.limited.length > 0) {
          for (const { key, quantity } of result.limited) cart.setQuantity(key, quantity)
          setProblem('limited')
        }
      },
      () => current && setProblem('failed'),
    )
    return () => {
      current = false
    }
  }, [enabled, lines, locale, refresh])

  // Until new prices arrive, quantities follow the bag while totals stay as last confirmed.
  const quantityOf = (key: string) => lines?.find((line) => lineKey(line) === key)?.quantity
  const visibleLines = (priced?.lines ?? []).filter((line) => quantityOf(line.key) !== undefined)
  const upToDate =
    visibleLines.length === lines?.length &&
    visibleLines.every((line) => line.quantity === quantityOf(line.key))

  return {
    lines,
    priced,
    visibleLines,
    quantityOf,
    upToDate,
    problem,
    clearProblem: () => setProblem(undefined),
    reprice: () => setRefresh((count) => count + 1),
  }
}
