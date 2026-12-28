export const MAX_QUANTITY = 99
export const MAX_LINES = 50

export type CartLine =
  | { type: 'product'; id: number; variantId: string; quantity: number }
  | { type: 'bundle'; id: number; quantity: number }

export const lineKey = (line: CartLine) =>
  line.type === 'product' ? `product:${line.id}:${line.variantId}` : `bundle:${line.id}`

const clamp = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(quantity)))

export function addLine(lines: CartLine[], added: CartLine): CartLine[] {
  const key = lineKey(added)
  if (lines.some((line) => lineKey(line) === key)) {
    return lines.map((line) =>
      lineKey(line) === key
        ? { ...line, quantity: clamp(line.quantity + added.quantity) }
        : line,
    )
  }
  if (lines.length >= MAX_LINES) return lines
  return [...lines, { ...added, quantity: clamp(added.quantity) }]
}

export const setLineQuantity = (lines: CartLine[], key: string, quantity: number) =>
  lines.map((line) => (lineKey(line) === key ? { ...line, quantity: clamp(quantity) } : line))

export const removeLines = (lines: CartLine[], keys: string[]) =>
  lines.filter((line) => !keys.includes(lineKey(line)))

/** Reads a saved cart, dropping anything that is not a valid line. */
export function parseCart(saved: string | null): CartLine[] {
  if (!saved) return []
  try {
    const value: unknown = JSON.parse(saved)
    return Array.isArray(value) ? value.filter(isCartLine).slice(0, MAX_LINES) : []
  } catch {
    return []
  }
}

function isCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== 'object') return false
  const line = value as Record<string, unknown>
  return (
    Number.isInteger(line.id) &&
    Number.isInteger(line.quantity) &&
    (line.quantity as number) >= 1 &&
    (line.quantity as number) <= MAX_QUANTITY &&
    (line.type === 'bundle' || (line.type === 'product' && typeof line.variantId === 'string'))
  )
}

export type BagItem =
  | { type: 'product'; id: number; variantId: string }
  | { type: 'bundle'; id: number }
