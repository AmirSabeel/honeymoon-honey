'use client'

import { toast } from '@payloadcms/ui'
import Link from 'next/link'
import { useState, type FormEvent } from 'react'

import { LOW_STOCK } from '@/lib/stock'

import { changeStock, type StockChange } from './actions'

export interface InventoryRow {
  id: string
  productId: number
  name: string
  weight: string
  /** Null when this weight is not counted. */
  stock: number | null
  /** False when staff switched the product or weight off. */
  onSale: boolean
}

const LABELS = {
  en: {
    search: 'Find a product',
    filter: 'Show',
    filters: { all: 'All', out: 'Out of stock', low: 'Low', uncounted: 'Not counted' },
    product: 'Product',
    weight: 'Weight',
    state: 'Status',
    stock: 'Jars',
    change: 'Change',
    states: {
      ok: 'In stock',
      out: 'Out of stock',
      low: 'Low',
      uncounted: 'Not counted',
      off: 'Switched off',
    },
    amount: (item: string) => `Number of jars, ${item}`,
    add: 'Add',
    set: 'Set as count',
    stop: 'Stop counting',
    none: 'Nothing matches.',
    saved: 'Stock saved',
    changed: 'This count changed since you opened the page. Check the new number and try again.',
    failed: 'Not saved. Try again.',
    number: 'Enter a whole number.',
  },
  ar: {
    search: 'ابحث عن منتج',
    filter: 'عرض',
    filters: { all: 'الكل', out: 'غير متوفر', low: 'منخفض', uncounted: 'غير محسوب' },
    product: 'المنتج',
    weight: 'الوزن',
    state: 'الحالة',
    stock: 'العدد',
    change: 'تعديل',
    states: {
      ok: 'متوفر',
      out: 'غير متوفر',
      low: 'منخفض',
      uncounted: 'غير محسوب',
      off: 'موقوف',
    },
    amount: (item: string) => `عدد العبوات، ${item}`,
    add: 'إضافة',
    set: 'تعيين العدد',
    stop: 'إيقاف العد',
    none: 'لا توجد نتائج.',
    saved: 'تم حفظ المخزون',
    changed: 'تغيّر هذا العدد منذ فتح الصفحة. راجع الرقم الجديد وحاول مرة أخرى.',
    failed: 'لم يتم الحفظ. حاول مرة أخرى.',
    number: 'أدخل عددًا صحيحًا.',
  },
}

const FILTERS = ['all', 'out', 'low', 'uncounted'] as const

function stateOf({ stock, onSale }: InventoryRow) {
  if (!onSale) return 'off'
  if (stock === null) return 'uncounted'
  if (stock === 0) return 'out'
  return stock <= LOW_STOCK ? 'low' : 'ok'
}

export function InventoryTable({
  rows: initial,
  locale,
}: {
  rows: InventoryRow[]
  locale: 'en' | 'ar'
}) {
  const labels = LABELS[locale]
  const [rows, setRows] = useState(initial)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all')
  const [busy, setBusy] = useState<string>()

  const shown = rows.filter(
    (row) =>
      row.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (filter === 'all' || stateOf(row) === filter),
  )

  async function save(change: StockChange) {
    setBusy(change.variantId)
    try {
      const { saved, stock } = await changeStock(change)
      setRows((all) => all.map((row) => (row.id === change.variantId ? { ...row, stock } : row)))
      if (saved) toast.success(labels.saved)
      else toast.error(labels.changed)
      return saved
    } catch {
      toast.error(labels.failed)
      return false
    } finally {
      setBusy(undefined)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>, row: InventoryRow) {
    event.preventDefault()
    const form = event.currentTarget
    const pressed = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value')
    const typed = String(new FormData(form).get('amount') ?? '').trim()
    if (!/^\d+$/.test(typed)) {
      toast.error(labels.number)
      return
    }
    const amount = Number(typed)
    const saved = await save(
      pressed === 'set'
        ? { mode: 'set', variantId: row.id, to: amount, from: row.stock }
        : { mode: 'add', variantId: row.id, amount },
    )
    if (saved) form.reset()
  }

  return (
    <>
      <div className="hm-toolbar">
        <label className="hm-field">
          {labels.search}
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <div className="hm-ranges" role="group" aria-label={labels.filter}>
          {FILTERS.map((each) => (
            <button
              key={each}
              type="button"
              aria-pressed={filter === each}
              onClick={() => setFilter(each)}
            >
              {labels.filters[each]}
            </button>
          ))}
        </div>
      </div>
      <div className="hm-panel hm-scroll">
        {shown.length === 0 ? (
          <p className="hm-empty hm-empty--alone">{labels.none}</p>
        ) : (
          <table className="hm-items hm-inventory">
            <thead>
              <tr>
                <th scope="col">{labels.product}</th>
                <th scope="col">{labels.weight}</th>
                <th scope="col">{labels.state}</th>
                <th scope="col">{labels.stock}</th>
                <th scope="col">{labels.change}</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((row) => (
                <tr key={row.id}>
                  <td>
                    <Link href={`/admin/collections/products/${row.productId}`}>
                      <bdi>{row.name}</bdi>
                    </Link>
                  </td>
                  <td>{row.weight}</td>
                  <td>
                    <span className={`hm-badge hm-badge--stock-${stateOf(row)}`}>
                      {labels.states[stateOf(row)]}
                    </span>
                  </td>
                  <td>
                    <strong>{row.stock ?? '–'}</strong>
                  </td>
                  <td>
                    <form className="hm-stock-form" onSubmit={(event) => handleSubmit(event, row)}>
                      <input
                        name="amount"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength={5}
                        aria-label={labels.amount(`${row.name} ${row.weight}`)}
                      />
                      <button
                        type="submit"
                        value="add"
                        className="hm-button"
                        disabled={busy === row.id}
                      >
                        {labels.add}
                      </button>
                      <button
                        type="submit"
                        value="set"
                        className="hm-button hm-button--plain"
                        disabled={busy === row.id}
                      >
                        {labels.set}
                      </button>
                      {row.stock !== null && (
                        <button
                          type="button"
                          className="hm-link"
                          disabled={busy === row.id}
                          onClick={() =>
                            void save({ mode: 'set', variantId: row.id, to: null, from: row.stock })
                          }
                        >
                          {labels.stop}
                        </button>
                      )}
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}
