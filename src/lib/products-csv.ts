import { parse } from 'csv-parse/sync'
import { stringify } from 'csv-stringify/sync'
import { z } from 'zod'

import { SLUG_PATTERN } from './slug'

/** One CSV row per product weight. Rows that share a slug belong to the same product. */
export const CSV_COLUMNS = [
  'slug',
  'name_en',
  'name_ar',
  'description_en',
  'description_ar',
  'category',
  'weight_grams',
  'price_qar',
  'sale_price_qar',
  'weight_in_stock',
  'in_stock',
  'featured',
] as const

/** Files made before stock was counted do not have this column, so it may be missing. */
const STOCK_COLUMN = 'stock_count'

const TRUE_VALUES = ['true', 'yes', '1', 'نعم']
const FALSE_VALUES = ['false', 'no', '0', 'لا']

const flag = (fallback: boolean) =>
  z.string().transform((value, ctx) => {
    const normalized = value.toLowerCase()
    if (normalized === '') return fallback
    if (TRUE_VALUES.includes(normalized)) return true
    if (FALSE_VALUES.includes(normalized)) return false
    ctx.addIssue({ code: 'custom', message: 'use yes or no' })
    return z.NEVER
  })

const positive = z.string().transform((value, ctx) => {
  const number = Number(value)
  if (value !== '' && Number.isFinite(number) && number > 0) return number
  ctx.addIssue({ code: 'custom', message: 'must be a number above 0' })
  return z.NEVER
})

const rowSchema = z
  .object({
    slug: z.string().regex(SLUG_PATTERN, 'use lowercase English letters, numbers and hyphens'),
    name_en: z.string().min(1, 'is required'),
    name_ar: z.string().min(1, 'is required'),
    description_en: z.string(),
    description_ar: z.string(),
    category: z.string().min(1, 'is required'),
    weight_grams: positive,
    price_qar: positive,
    sale_price_qar: z.preprocess((value) => (value === '' ? null : value), positive.nullable()),
    weight_in_stock: flag(true),
    in_stock: flag(true),
    featured: flag(false),
    stock_count: z
      .string()
      .default('')
      .refine((value) => /^\d*$/.test(value), 'must be a whole number, or empty')
      .transform((value) => (value === '' ? undefined : Number(value))),
  })
  .refine((row) => row.sale_price_qar === null || row.sale_price_qar < row.price_qar, {
    path: ['sale_price_qar'],
    message: 'must be lower than price_qar',
  })

export interface CsvVariant {
  grams: number
  price: number
  salePrice: number | null
  inStock: boolean
  /** Empty keeps the count the product already has. */
  stock?: number
}

export interface CsvProduct {
  slug: string
  name: { en: string; ar: string }
  description: { en: string; ar: string }
  category: string
  inStock: boolean
  featured: boolean
  variants: CsvVariant[]
}

// Spreadsheet apps run cells that start with these as formulas.
const FORMULA_START = /^[=+\-@\t\r]/

const protectCell = (value: string) => (FORMULA_START.test(value) ? `'${value}` : value)
const unprotectCell = (value: string) =>
  value.startsWith("'") && FORMULA_START.test(value.slice(1)) ? value.slice(1) : value

const yesNo = (value: boolean) => (value ? 'yes' : 'no')

export function stringifyProducts(products: CsvProduct[]): string {
  const rows = products.flatMap((product) =>
    product.variants.map((variant) => [
      product.slug,
      protectCell(product.name.en),
      protectCell(product.name.ar),
      protectCell(product.description.en),
      protectCell(product.description.ar),
      product.category,
      variant.grams,
      variant.price,
      variant.salePrice ?? '',
      yesNo(variant.inStock),
      yesNo(product.inStock),
      yesNo(product.featured),
      variant.stock ?? '',
    ]),
  )
  // The BOM makes Excel read Arabic correctly.
  return stringify(rows, { header: true, columns: [...CSV_COLUMNS, STOCK_COLUMN], bom: true })
}

export function parseProducts(csv: string): { products: CsvProduct[]; errors: string[] } {
  let records: Record<string, string>[]
  try {
    records = parse(csv, { bom: true, columns: true, skip_empty_lines: true, trim: true })
  } catch (error) {
    return { products: [], errors: [error instanceof Error ? error.message : 'Unreadable CSV'] }
  }

  const [first] = records
  if (!first) return { products: [], errors: ['The file has no rows'] }

  const missing = CSV_COLUMNS.filter((column) => !(column in first))
  if (missing.length > 0) {
    return { products: [], errors: [`Missing columns: ${missing.join(', ')}`] }
  }

  const errors: string[] = []
  const products = new Map<string, CsvProduct>()

  records.forEach((record, index) => {
    const row = index + 2 // Row 1 is the header.
    const cleaned = Object.fromEntries(
      Object.entries(record).map(([key, value]) => [key, unprotectCell(value)]),
    )
    const result = rowSchema.safeParse(cleaned)
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(`Row ${row}, ${issue.path.join('.')}: ${issue.message}`)
      }
      return
    }

    const data = result.data
    const variant: CsvVariant = {
      grams: data.weight_grams,
      price: data.price_qar,
      salePrice: data.sale_price_qar,
      inStock: data.weight_in_stock,
      ...(data.stock_count === undefined ? {} : { stock: data.stock_count }),
    }
    const existing = products.get(data.slug)
    if (!existing) {
      products.set(data.slug, {
        slug: data.slug,
        name: { en: data.name_en, ar: data.name_ar },
        description: { en: data.description_en, ar: data.description_ar },
        category: data.category,
        inStock: data.in_stock,
        featured: data.featured,
        variants: [variant],
      })
    } else if (existing.variants.some((item) => item.grams === variant.grams)) {
      errors.push(`Row ${row}: ${data.slug} already has a ${variant.grams} g weight`)
    } else {
      existing.variants.push(variant)
    }
  })

  return { products: [...products.values()], errors }
}
