import { Plus } from './Plus'

export interface Panel {
  title: string
  lines: string[]
}

/** Sections that open and close, under the buy button. The first one starts open. */
export function InfoPanels({ panels }: { panels: Panel[] }) {
  return (
    <div className="mt-7 border-t border-line">
      {panels
        .filter((panel) => panel.lines.length > 0)
        .map((panel, index) => (
          <details
            key={panel.title}
            open={index === 0}
            className="fold group border-b border-line"
          >
            <summary className="flex list-none items-center justify-between py-4.5 font-display text-xl leading-snug [&::-webkit-details-marker]:hidden">
              {panel.title}
              <Plus />
            </summary>
            <div className="space-y-2 pb-5 text-muted">
              {panel.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </details>
        ))}
    </div>
  )
}
