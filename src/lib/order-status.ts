export const ORDER_STATUSES = [
  { value: 'new', label: { en: 'New', ar: 'جديد' } },
  { value: 'confirmed', label: { en: 'Confirmed', ar: 'مؤكد' } },
  { value: 'delivered', label: { en: 'Delivered', ar: 'تم التوصيل' } },
  { value: 'cancelled', label: { en: 'Cancelled', ar: 'ملغي' } },
] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]['value']

/** Accepted by the shop. A new order may never have been sent on WhatsApp. */
export const isSold = (status: OrderStatus) => status === 'confirmed' || status === 'delivered'

/** Where an order came from. The checkout writes "website", staff choose one of the others. */
export const ORDER_SOURCES = [
  { value: 'website', label: { en: 'Website', ar: 'الموقع' } },
  { value: 'whatsapp', label: { en: 'WhatsApp', ar: 'واتساب' } },
  { value: 'phone', label: { en: 'Phone call', ar: 'مكالمة هاتفية' } },
  { value: 'instagram', label: { en: 'Instagram', ar: 'إنستغرام' } },
  { value: 'shop', label: { en: 'In person', ar: 'حضوريًا' } },
  { value: 'other', label: { en: 'Other', ar: 'أخرى' } },
] as const

export type OrderSource = (typeof ORDER_SOURCES)[number]['value']

/** The admin runs in Arabic unless the user picked English. */
export const adminLocale = (language: string) => (language === 'en' ? 'en' : 'ar')
