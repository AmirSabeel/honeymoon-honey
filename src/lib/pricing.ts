export type Offer = { enabled?: boolean | null; endsAt?: string | null } | null | undefined

export function isOfferActive(offer: Offer, now = Date.now()): boolean {
  if (!offer?.enabled) return false
  return !offer.endsAt || new Date(offer.endsAt).getTime() > now
}

export interface Price {
  /** What the customer pays, in QAR. */
  amount: number
  /** The regular price, present only when a sale price applies. */
  was?: number
  discountPercent?: number
}

export function resolvePrice(
  source: { price: number; salePrice?: number | null },
  offerActive: boolean,
): Price {
  const { price, salePrice } = source
  if (!offerActive || !salePrice || salePrice >= price) return { amount: price }
  return {
    amount: salePrice,
    was: price,
    discountPercent: Math.round((1 - salePrice / price) * 100),
  }
}
