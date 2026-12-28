/** One weight of a product, and how many jars of it are needed. */
export interface StockUnit {
  product: number
  grams: number
  quantity: number
}

/** Inventory marks a weight as low from this count down. */
export const LOW_STOCK = 5

/** An empty count means the weight is not counted, so only the "In stock" box decides. */
export const isAvailable = (
  variant: { inStock?: boolean | null; stock?: number | null },
  quantity = 1,
) =>
  Boolean(variant.inStock) &&
  (variant.stock === null || variant.stock === undefined || variant.stock >= quantity)

export const unitKey = ({ product, grams }: { product: number; grams: number }) =>
  `${product}:${grams}`

/** Adds up repeated weights. The fixed order stops two orders from waiting on each other. */
export function mergeUnits(units: StockUnit[]): StockUnit[] {
  const merged = new Map<string, StockUnit>()
  for (const unit of units) {
    const key = unitKey(unit)
    const quantity = (merged.get(key)?.quantity ?? 0) + unit.quantity
    merged.set(key, { product: unit.product, grams: unit.grams, quantity })
  }
  return [...merged.values()].sort((a, b) => a.product - b.product || a.grams - b.grams)
}

/**
 * How many of the wanted items the stock allows. Takes them out of `levels`, so later lines in the
 * same bag see what is left. Weights missing from `levels` are not counted.
 */
export function takeFromLevels(
  levels: Map<string, number>,
  units: StockUnit[],
  wanted: number,
): number {
  const merged = mergeUnits(units)
  const allowed = Math.min(
    wanted,
    ...merged.map((unit) =>
      Math.floor((levels.get(unitKey(unit)) ?? Infinity) / unit.quantity),
    ),
  )
  for (const unit of merged) {
    const level = levels.get(unitKey(unit))
    if (level !== undefined) levels.set(unitKey(unit), level - allowed * unit.quantity)
  }
  return allowed
}
