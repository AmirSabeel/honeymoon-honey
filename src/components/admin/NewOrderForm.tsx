'use client'

import { toast } from '@payloadcms/ui'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'

import { lineKey, MAX_QUANTITY, type BagItem } from '@/lib/cart-line'
import { formatPrice } from '@/lib/format'
import type { CustomerField } from '@/lib/order'
import { ORDER_SOURCES } from '@/lib/order-status'

import { createStaffOrder, type StaffOrderInput } from './actions'

export interface OrderChoice {
  line: BagItem
  label: string
  price: number
  /** Jars left. Missing when they are not counted. */
  left?: number
}

const LABELS = {
  en: {
    items: 'Items',
    add: 'Add an item',
    choose: 'Choose an item',
    left: (count: number) => `${count} left`,
    quantity: (item: string) => `Quantity, ${item}`,
    remove: 'Remove',
    total: 'Total',
    customer: 'Customer',
    name: 'Name',
    phone: 'Phone',
    email: 'Email (optional)',
    note: 'Note (optional)',
    language: 'Customer’s language',
    source: 'Ordered through',
    confirmed: 'Already confirmed with the customer',
    save: 'Create order',
    saving: 'Saving…',
    noItems: 'Add at least one item.',
    invalid: {
      name: 'Enter a name.',
      phone: 'Enter a valid phone number.',
      email: 'Enter a valid email, or leave it empty.',
      note: 'The note is too long.',
    },
    stock: 'There is not enough stock for this order. Check Inventory.',
    failed: 'Not saved. Try again.',
    saved: (number: string) => `Order ${number} created`,
  },
  ar: {
    items: 'المنتجات',
    add: 'إضافة منتج',
    choose: 'اختر منتجًا',
    left: (count: number) => `المتبقي ${count}`,
    quantity: (item: string) => `الكمية، ${item}`,
    remove: 'إزالة',
    total: 'الإجمالي',
    customer: 'العميل',
    name: 'الاسم',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني (اختياري)',
    note: 'ملاحظة (اختياري)',
    language: 'لغة العميل',
    source: 'مصدر الطلب',
    confirmed: 'تم التأكيد مع العميل',
    save: 'إنشاء الطلب',
    saving: 'جارٍ الحفظ…',
    noItems: 'أضف منتجًا واحدًا على الأقل.',
    invalid: {
      name: 'أدخل الاسم.',
      phone: 'أدخل رقم هاتف صحيحًا.',
      email: 'أدخل بريدًا صحيحًا أو اتركه فارغًا.',
      note: 'الملاحظة طويلة جدًا.',
    },
    stock: 'المخزون لا يكفي لهذا الطلب. راجع صفحة المخزون.',
    failed: 'لم يتم الحفظ. حاول مرة أخرى.',
    saved: (number: string) => `تم إنشاء الطلب ${number}`,
  },
}

const keyOf = (line: BagItem) => lineKey({ ...line, quantity: 1 })

export function NewOrderForm({
  choices,
  locale,
}: {
  choices: OrderChoice[]
  locale: 'en' | 'ar'
}) {
  const labels = LABELS[locale]
  const router = useRouter()
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [errors, setErrors] = useState<CustomerField[]>([])
  const [saving, setSaving] = useState(false)

  const quantityOf = (line: BagItem) => quantities[keyOf(line)] ?? 0
  const chosen = choices.filter(({ line }) => quantityOf(line) > 0)
  const total = chosen.reduce((sum, { line, price }) => sum + price * quantityOf(line), 0)

  const setQuantity = (key: string, quantity: number) =>
    setQuantities((all) => ({ ...all, [key]: quantity }))

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (chosen.length === 0) {
      toast.error(labels.noItems)
      return
    }
    const data = new FormData(event.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '')
    setSaving(true)
    setErrors([])
    try {
      const result = await createStaffOrder({
        lines: chosen.map(({ line }) => ({ ...line, quantity: quantityOf(line) })),
        language: field('language') as StaffOrderInput['language'],
        source: field('source') as StaffOrderInput['source'],
        status: data.has('confirmed') ? 'confirmed' : 'new',
        adminLanguage: locale,
        customer: {
          name: field('name'),
          phone: field('phone'),
          email: field('email'),
          note: field('note'),
        },
      })
      if (result.status === 'saved') {
        toast.success(labels.saved(result.number))
        router.push(`/admin/collections/orders/${result.id}`)
        return
      }
      if (result.status === 'invalid') setErrors(result.fields)
      else toast.error(result.status === 'stock' ? labels.stock : result.message)
    } catch {
      toast.error(labels.failed)
    }
    setSaving(false)
  }

  const customerField = (name: CustomerField, type: string, maxLength: number) => (
    <label className="hm-field">
      {labels[name]}
      <input
        name={name}
        type={type}
        maxLength={maxLength}
        dir={type === 'text' ? 'auto' : 'ltr'}
        aria-invalid={errors.includes(name)}
        aria-describedby={errors.includes(name) ? `${name}-error` : undefined}
      />
      {errors.includes(name) && (
        <span id={`${name}-error`} className="hm-error">
          {labels.invalid[name]}
        </span>
      )}
    </label>
  )

  return (
    <form onSubmit={handleSubmit} noValidate>
      <section className="hm-panel hm-panel--padded">
        <h2>{labels.items}</h2>
        {chosen.length > 0 && (
          <ul className="hm-list hm-order-lines">
            {chosen.map(({ line, label, price, left }) => (
              <li key={keyOf(line)}>
                <span>
                  <bdi>{label}</bdi>
                  {left !== undefined && <small>{labels.left(left)}</small>}
                </span>
                <input
                  type="number"
                  min={1}
                  max={Math.min(left ?? MAX_QUANTITY, MAX_QUANTITY)}
                  value={quantityOf(line)}
                  aria-label={labels.quantity(label)}
                  onChange={(event) => {
                    const typed = Math.trunc(Number(event.target.value)) || 1
                    setQuantity(keyOf(line), Math.min(MAX_QUANTITY, Math.max(1, typed)))
                  }}
                />
                <strong>{formatPrice(price * quantityOf(line), locale)}</strong>
                <button
                  type="button"
                  className="hm-link"
                  onClick={() => setQuantity(keyOf(line), 0)}
                >
                  {labels.remove}
                </button>
              </li>
            ))}
          </ul>
        )}
        <label className="hm-field">
          {labels.add}
          <select value="" onChange={(event) => setQuantity(event.target.value, 1)}>
            <option value="" disabled>
              {labels.choose}
            </option>
            {choices
              .filter(({ line }) => quantityOf(line) === 0)
              .map(({ line, label, price, left }) => (
                <option key={keyOf(line)} value={keyOf(line)}>
                  {[label, formatPrice(price, locale), left !== undefined && labels.left(left)]
                    .filter(Boolean)
                    .join(' · ')}
                </option>
              ))}
          </select>
        </label>
        <p className="hm-total" aria-live="polite">
          {labels.total} <strong>{formatPrice(total, locale)}</strong>
        </p>
      </section>

      <section className="hm-panel hm-panel--padded">
        <h2>{labels.customer}</h2>
        <div className="hm-fields">
          {customerField('name', 'text', 80)}
          {customerField('phone', 'tel', 40)}
          {customerField('email', 'email', 200)}
          <label className="hm-field">
            {labels.language}
            <select name="language" defaultValue={locale}>
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>
          </label>
          <label className="hm-field">
            {labels.source}
            <select name="source" defaultValue="phone">
              {ORDER_SOURCES.filter(({ value }) => value !== 'website').map(({ value, label }) => (
                <option key={value} value={value}>
                  {label[locale]}
                </option>
              ))}
            </select>
          </label>
          {customerField('note', 'text', 500)}
        </div>
        <label className="hm-check">
          <input type="checkbox" name="confirmed" />
          {labels.confirmed}
        </label>
      </section>
      <button type="submit" className="hm-button" disabled={saving}>
        {saving ? labels.saving : labels.save}
      </button>
    </form>
  )
}
