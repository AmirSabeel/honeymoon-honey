import { ORDER_STATUSES } from '@/lib/order-status'
import type { Locale } from '@/i18n/routing'

export function StatusBadge({ status, locale }: { status: string; locale: Locale }) {
  const label = ORDER_STATUSES.find((item) => item.value === status)?.label[locale]
  return label ? <span className={`hm-badge hm-badge--${status}`}>{label}</span> : null
}
