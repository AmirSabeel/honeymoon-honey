/**
 * Sets part of a heading in italics. Text between *stars* is stressed. Without stars, the last
 * `tail` words are.
 */
export function Emphasis({ text, tail = 0 }: { text?: string | null; tail?: number }) {
  if (!text) return null
  const marked = text.split('*')
  if (marked.length > 2) {
    return marked.map((part, index) => (index % 2 === 1 ? <em key={index}>{part}</em> : part))
  }
  const words = text.split(' ')
  if (tail === 0 || words.length <= tail) return text
  return (
    <>
      {words.slice(0, -tail).join(' ')} <em>{words.slice(-tail).join(' ')}</em>
    </>
  )
}
