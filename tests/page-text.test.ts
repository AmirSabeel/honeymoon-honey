import { describe, expect, it } from 'vitest'

import { pageSummary, parsePageText } from '@/lib/page-text'
import { helpPages } from '@/seed/page-content'

describe('parsePageText', () => {
  it('reads headings, paragraphs and lists', () => {
    expect(parsePageText('Intro\nsecond line\n\n## Title\nBody\n- One\r\n- Two\n\nEnd')).toEqual([
      { type: 'paragraph', text: 'Intro\nsecond line' },
      { type: 'heading', text: 'Title' },
      { type: 'paragraph', text: 'Body' },
      { type: 'list', items: ['One', 'Two'] },
      { type: 'paragraph', text: 'End' },
    ])
  })

  it('uses the first paragraph as the summary', () => {
    expect(pageSummary('## Title\n\nFirst\nparagraph\n\nSecond')).toBe('First paragraph')
    expect(pageSummary('')).toBe('')
  })
})

describe('help pages', () => {
  it.each(helpPages)('$slug has the same structure in both languages', ({ text }) => {
    const shape = (value: string) =>
      parsePageText(value).map((block) =>
        block.type === 'list' ? `list ${block.items.length}` : block.type,
      )
    expect(shape(text.ar)).toEqual(shape(text.en))
    expect(text.ar.split('[أضف:').length).toBe(text.en.split('[Add:').length)
  })
})
