'use client'

import { useState, type KeyboardEvent } from 'react'

export interface Column {
  /** Short name under the column. */
  label: string
  /** Full name in the tooltip and the table. */
  title: string
  value: number
  /** Formatted values, the main one first. */
  details: string[]
}

/** Columns for one measure over time. Every value is also in the table below the chart. */
export function ColumnChart({
  name,
  columns,
  ticks,
  tableLabel,
  headings,
}: {
  name: string
  columns: Column[]
  ticks: { value: number; label: string }[]
  tableLabel: string
  headings: string[]
}) {
  const [active, setActive] = useState<number>()
  const top = ticks.at(-1)?.value || 1
  const labelEvery = Math.ceil(columns.length / 8)
  const column = active === undefined ? undefined : columns[active]
  const position = active === undefined ? 0 : ((active + 0.5) / columns.length) * 100

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') return setActive(undefined)
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    const step = (event.key === 'ArrowRight') === rtl ? -1 : 1
    setActive((index = step > 0 ? -1 : columns.length) =>
      Math.min(columns.length - 1, Math.max(0, index + step)),
    )
  }

  return (
    <>
      <div
        className="hm-chart"
        role="group"
        aria-label={name}
        tabIndex={0}
        onKeyDown={handleKey}
        onBlur={() => setActive(undefined)}
        onPointerLeave={() => setActive(undefined)}
      >
        <div className="hm-chart__plot">
          {ticks.map((tick) => (
            <div
              key={tick.value}
              className="hm-chart__tick"
              style={{ insetBlockEnd: `${(tick.value / top) * 100}%` }}
            >
              <span>{tick.label}</span>
            </div>
          ))}
          <div className="hm-chart__columns">
            {columns.map(({ title, value }, index) => (
              <div
                key={title}
                className="hm-chart__slot"
                data-active={index === active || undefined}
                onPointerEnter={() => setActive(index)}
                onPointerDown={() => setActive(index)}
              >
                <div className="hm-chart__bar" style={{ blockSize: `${(value / top) * 100}%` }} />
              </div>
            ))}
            {column && (
              <div
                className="hm-chart__tip"
                role="status"
                style={{ insetInlineStart: `${position}%`, '--shift': position } as React.CSSProperties}
              >
                <strong>{column.details[0]}</strong>
                {column.details.slice(1).map((detail) => (
                  <span key={detail}>{detail}</span>
                ))}
                <span>{column.title}</span>
              </div>
            )}
          </div>
        </div>
        <div className="hm-chart__labels" aria-hidden>
          {columns.map(({ title, label }, index) => (
            <span key={title}>
              {index % labelEvery === 0 && (
                // Phones only have room for every second one.
                <i data-extra={(index / labelEvery) % 2 === 1 || undefined}>{label}</i>
              )}
            </span>
          ))}
        </div>
      </div>
      <details className="hm-table">
        <summary>{tableLabel}</summary>
        <div>
          <table>
            <thead>
              <tr>
                {headings.map((heading) => (
                  <th key={heading} scope="col">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {columns.map(({ title, details }) => (
                <tr key={title}>
                  <th scope="row">{title}</th>
                  {details.map((detail, index) => (
                    <td key={index}>{detail}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  )
}
