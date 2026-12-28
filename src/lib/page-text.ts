export type PageBlock =
  | { type: 'heading' | 'paragraph'; text: string }
  | { type: 'list'; items: string[] }

/** Reads help page text: "## " starts a heading, "- " a list item, and an empty line a new paragraph. */
export function parsePageText(text: string): PageBlock[] {
  const blocks: PageBlock[] = []
  let open: PageBlock | undefined

  for (const line of text.split(/\r?\n/).map((raw) => raw.trim())) {
    if (!line) {
      open = undefined
    } else if (line.startsWith('## ')) {
      blocks.push({ type: 'heading', text: line.slice(3).trim() })
      open = undefined
    } else if (line.startsWith('- ')) {
      const item = line.slice(2).trim()
      if (open?.type === 'list') open.items.push(item)
      else blocks.push((open = { type: 'list', items: [item] }))
    } else if (open?.type === 'paragraph') {
      open.text += `\n${line}`
    } else {
      blocks.push((open = { type: 'paragraph', text: line }))
    }
  }
  return blocks
}

/** The first paragraph, for search results and link previews. */
export function pageSummary(text: string): string {
  for (const block of parsePageText(text)) {
    if (block.type === 'paragraph') return block.text.replace(/\n/g, ' ')
  }
  return ''
}
