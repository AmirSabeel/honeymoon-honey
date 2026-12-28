import { toLatinDigits } from './order'

const FIRST_NUMBER = 1000

export const formatOrderNumber = (id: number) => `HM-${FIRST_NUMBER + id}`

/** Reads "HM-1001", "hm 1001", "1001" or Arabic digits. */
export function parseOrderNumber(value: string): string | undefined {
  const match = /^(?:HM)?[\s#-]*(\d{4,10})$/i.exec(toLatinDigits(value).trim())
  return match ? `HM-${match[1]}` : undefined
}
