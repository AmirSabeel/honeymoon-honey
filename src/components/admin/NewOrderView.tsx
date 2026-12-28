import { redirect } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'

import { findBundles, findProducts, getStockLevels } from '@/lib/catalog'
import { adminLocale } from '@/lib/order-status'
import { unitKey } from '@/lib/stock'

import { AdminPage } from './AdminPage'
import { NewOrderForm, type OrderChoice } from './NewOrderForm'

const LABELS = {
  en: {
    title: 'New order',
    text: 'For orders taken by phone, chat or in person. The customer can track it like any other order.',
  },
  ar: {
    title: 'طلب جديد',
    text: 'للطلبات عبر الهاتف أو المحادثة أو حضوريًا. يمكن للعميل متابعته مثل أي طلب آخر.',
  },
}

export async function NewOrderView(view: AdminViewServerProps) {
  const { req } = view.initPageResult
  // Payload does not ask for a sign-in on custom pages.
  if (!req.user) redirect('/admin/login?redirect=%2Fadmin%2Fnew-order')
  const locale = adminLocale(req.i18n.language)
  const [products, bundles] = await Promise.all([findProducts(locale), findBundles(locale)])
  const levels = await getStockLevels(products.map(({ id }) => id))

  const choices: OrderChoice[] = [
    ...products.flatMap((product) =>
      product.variants
        .filter((variant) => variant.inStock)
        .map((variant) => ({
          line: { type: 'product' as const, id: product.id, variantId: variant.id },
          label: `${product.name}, ${variant.label}`,
          price: variant.price.amount,
          left: levels.get(unitKey({ product: product.id, grams: variant.grams })),
        })),
    ),
    ...bundles
      .filter((bundle) => bundle.inStock)
      .map((bundle) => ({
        line: { type: 'bundle' as const, id: bundle.id },
        label: bundle.name,
        price: bundle.price.amount,
      })),
  ]
  return (
    <AdminPage view={view} {...LABELS[locale]}>
      <NewOrderForm choices={choices} locale={locale} />
    </AdminPage>
  )
}
