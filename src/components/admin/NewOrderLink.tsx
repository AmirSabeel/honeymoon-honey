import Link from 'next/link'
import type { ServerProps } from 'payload'

import { adminLocale } from '@/lib/order-status'

/** Above the list of orders. */
export function NewOrderLink({ i18n }: Pick<ServerProps, 'i18n'>) {
  return (
    <p className="hm-list-action">
      <Link href="/admin/new-order" className="hm-button">
        {adminLocale(i18n.language) === 'ar' ? 'طلب جديد' : 'New order'}
      </Link>
    </p>
  )
}
