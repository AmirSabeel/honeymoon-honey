import type { FieldHook } from 'payload'

/**
 * Lets staff type a stock count on the product form without undoing orders confirmed while the form
 * was open. An untouched count keeps the current one, and a changed count moves it by the same amount:
 * 10 changed to 20 while an order took 2 becomes 18.
 */
export const keepCurrentStock: FieldHook = ({ value, siblingData, previousSiblingDoc }) => {
  const seen = siblingData?.stockSeen as number | null | undefined
  // A new weight, or an import that never saw a count.
  if (!previousSiblingDoc?.id || value === undefined || seen === undefined) return value

  const current = (previousSiblingDoc.stock as number | null | undefined) ?? null
  if (value === seen) return current
  if (typeof value !== 'number' || seen === null || current === null) return value
  return Math.max(0, value + current - seen)
}
