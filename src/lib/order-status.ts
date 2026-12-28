export const ORDER_STATUSES = [
  { value: 'new', label: { en: 'New', ar: 'جديد' } },
  { value: 'confirmed', label: { en: 'Confirmed', ar: 'مؤكد' } },
  { value: 'delivered', label: { en: 'Delivered', ar: 'تم التوصيل' } },
  { value: 'cancelled', label: { en: 'Cancelled', ar: 'ملغي' } },
] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]['value']

/** Accepted by the shop. A new order may never have been sent on WhatsApp. */
export const isSold = (status: OrderStatus) => status === 'confirmed' || status === 'delivered'

/** The admin runs in Arabic unless the user picked English. */
export const adminLocale = (language: string) => (language === 'en' ? 'en' : 'ar')
