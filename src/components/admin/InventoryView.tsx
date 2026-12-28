import { redirect } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'

import { formatWeight } from '@/lib/format'
import { adminLocale } from '@/lib/order-status'

import { AdminPage } from './AdminPage'
import { InventoryTable } from './InventoryTable'

const LABELS = {
  en: {
    title: 'Inventory',
    text: 'Confirming an order takes its jars out of stock. Cancelling it puts them back. At 0, the shop shows "Out of stock". A dash means the weight is not counted.',
  },
  ar: {
    title: 'المخزون',
    text: 'تأكيد الطلب يخصم منتجاته من المخزون، وإلغاؤه يعيدها. عند 0 يظهر «غير متوفر» في المتجر. الشرطة تعني أن الوزن غير محسوب.',
  },
}

export async function InventoryView(view: AdminViewServerProps) {
  const { req } = view.initPageResult
  // Payload does not ask for a sign-in on custom pages.
  if (!req.user) redirect('/admin/login?redirect=%2Fadmin%2Finventory')
  const locale = adminLocale(req.i18n.language)
  const { docs } = await req.payload.find({
    collection: 'products',
    locale,
    depth: 0,
    pagination: false,
    sort: '_order',
    overrideAccess: false,
    user: req.user,
    select: { name: true, inStock: true, variants: true },
  })
  const rows = docs.flatMap((product) =>
    [...product.variants]
      .sort((a, b) => a.grams - b.grams)
      .map((variant) => ({
        id: variant.id!,
        productId: product.id,
        name: product.name,
        weight: formatWeight(variant.grams, locale),
        stock: variant.stock ?? null,
        onSale: Boolean(product.inStock && variant.inStock),
      })),
  )
  return (
    <AdminPage view={view} {...LABELS[locale]}>
      <InventoryTable rows={rows} locale={locale} />
    </AdminPage>
  )
}
