import { Plus } from './Plus'

/** Questions with thin lines between them. Uses <details>, so it works before scripts load. */
export function Faq({ items }: { items: { id?: string | null; question: string; answer: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.id ?? item.question} className="fold group border-b border-line">
          <summary className="flex list-none items-center justify-between gap-6 py-4 font-display text-xl leading-snug [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus />
          </summary>
          <p className="max-w-2xl pb-4 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}
