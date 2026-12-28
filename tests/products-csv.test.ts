import { describe, expect, it } from 'vitest'

import { CSV_COLUMNS, parseProducts, stringifyProducts, type CsvProduct } from '@/lib/products-csv'

const sidr: CsvProduct = {
  slug: 'sidr-honey',
  name: { en: 'Sidr Honey', ar: 'عسل السدر' },
  description: { en: 'Thick, dark\nand "warm"', ar: 'كثيف، داكن' },
  category: 'sidr',
  inStock: true,
  featured: false,
  variants: [
    { grams: 250, price: 85, salePrice: 75, inStock: true, stock: 0 },
    { grams: 500, price: 155.5, salePrice: null, inStock: false },
  ],
}

const header = CSV_COLUMNS.join(',')
const row = (values: Partial<Record<(typeof CSV_COLUMNS)[number], string>>) =>
  CSV_COLUMNS.map(
    (column) =>
      values[column] ??
      { slug: 'a', name_en: 'A', name_ar: 'أ', category: 'c', weight_grams: '250', price_qar: '10' }[
        column as string
      ] ??
      '',
  ).join(',')

describe('products CSV', () => {
  it('survives an export and import', () => {
    expect(parseProducts(stringifyProducts([sidr]))).toEqual({ products: [sidr], errors: [] })
  })

  it('neutralises spreadsheet formulas and restores them on import', () => {
    const risky = { ...sidr, name: { en: '=HYPERLINK("x")', ar: '+974' } }
    const csv = stringifyProducts([risky])
    expect(csv).toContain(`'=HYPERLINK`)
    expect(parseProducts(csv).products[0]?.name).toEqual(risky.name)
  })

  it('applies defaults to empty yes/no cells', () => {
    const { products } = parseProducts(`${header}\n${row({})}`)
    expect(products[0]).toMatchObject({ inStock: true, featured: false })
  })

  it('reports every bad cell with its row number', () => {
    const { errors } = parseProducts(
      [header, row({ price_qar: 'abc' }), row({ slug: 'Bad Slug', in_stock: 'maybe' })].join('\n'),
    )
    expect(errors).toHaveLength(3)
    expect(errors[0]).toMatch(/^Row 2, price_qar/)
    expect(errors[1]).toMatch(/^Row 3, slug/)
  })

  it('rejects repeated weights and sale prices above the price', () => {
    expect(parseProducts([header, row({}), row({})].join('\n')).errors).toHaveLength(1)
    expect(parseProducts([header, row({ sale_price_qar: '12' })].join('\n')).errors).toHaveLength(1)
  })

  it('names missing columns', () => {
    expect(parseProducts('slug,name_en\na,b').errors[0]).toContain('price_qar')
  })
})
