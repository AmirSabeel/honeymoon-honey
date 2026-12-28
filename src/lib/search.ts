import type { Photo } from './catalog'

export interface SearchItem {
  href: string
  name: string
  detail: string
  photo?: Photo
  /** Names and categories in both languages, already passed through searchable(). */
  words: string
}

/** Makes "Manuka" match "Mānuka", and "ازهار" match "أزهار". */
export const searchable = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('ى', 'ي')
    .replaceAll('ة', 'ه')
    .toLowerCase()

/** Items that contain every word of the query. */
export function searchItems(items: SearchItem[], query: string): SearchItem[] {
  const terms = searchable(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return []
  return items.filter((item) => terms.every((term) => item.words.includes(term)))
}
