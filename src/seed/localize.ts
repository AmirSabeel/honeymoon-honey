import type { Localized } from './content'

export type Lang = keyof Localized

const isLocalized = (value: object): value is Localized =>
  'en' in value && 'ar' in value && Object.keys(value).length === 2

/** Replaces every { en, ar } pair with the text for one language. */
export function pick(value: unknown, lang: Lang): unknown {
  if (Array.isArray(value)) return value.map((item) => pick(item, lang))
  if (value && typeof value === 'object') {
    if (isLocalized(value)) return value[lang]
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, pick(item, lang)]))
  }
  return value
}

/** Copies saved array row ids onto the data, so the Arabic text lands in the same rows. */
export function withRowIds(value: unknown, saved: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item, index) => {
      const row = Array.isArray(saved) ? saved[index] : undefined
      const merged = withRowIds(item, row)
      return merged && typeof merged === 'object' && row?.id ? { ...merged, id: row.id } : merged
    })
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        withRowIds(item, (saved as Record<string, unknown> | undefined)?.[key]),
      ]),
    )
  }
  return value
}
