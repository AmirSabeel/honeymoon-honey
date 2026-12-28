import { describe, expect, it } from 'vitest'

import { searchable, searchItems } from '@/lib/search'

const item = (name: string, words: string) => ({
  href: '/',
  name,
  detail: '',
  words: searchable(words),
})
const items = [
  item('Mānuka', 'KĀRE Mānuka Honey عسل مانوكا'),
  item('Wildflower', 'Wildflower Honey عسل الأزهار البرية'),
]
const find = (query: string) => searchItems(items, query).map(({ name }) => name)

describe('search', () => {
  it('ignores case and accents', () => expect(find('manuka')).toEqual(['Mānuka']))
  it('matches Arabic without hamza', () => expect(find('ازهار')).toEqual(['Wildflower']))
  it('needs every word', () => {
    expect(find('honey')).toHaveLength(2)
    expect(find('wild honey')).toEqual(['Wildflower'])
    expect(find('sidr honey')).toEqual([])
  })
  it('returns nothing for an empty query', () => expect(find('  ')).toEqual([]))
})
