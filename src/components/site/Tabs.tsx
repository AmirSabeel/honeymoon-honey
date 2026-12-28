'use client'

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export interface Tab {
  key: string
  label: string
  content: ReactNode
}

/** Keyboard and screen reader behaviour for a set of tabs. The caller lays them out. */
export function useTabs(count: number) {
  const id = useId()
  const [current, setCurrent] = useState(0)
  const list = useRef<HTMLDivElement>(null)

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    const moves: Record<string, number> = {
      ArrowDown: current + 1,
      ArrowUp: current - 1,
      ArrowRight: current + (rtl ? -1 : 1),
      ArrowLeft: current + (rtl ? 1 : -1),
      Home: 0,
      End: count - 1,
    }
    const target = moves[event.key]
    if (target === undefined) return
    event.preventDefault()
    const next = (target + count) % count
    setCurrent(next)
    list.current?.querySelectorAll<HTMLElement>('[role=tab]')[next]?.focus()
  }

  return {
    current,
    listProps: { ref: list, role: 'tablist', onKeyDown },
    tabProps: (index: number) => ({
      type: 'button' as const,
      role: 'tab',
      id: `${id}-tab-${index}`,
      'aria-selected': index === current,
      'aria-controls': `${id}-panel-${index}`,
      tabIndex: index === current ? 0 : -1,
      onClick: () => setCurrent(index),
    }),
    panelProps: (index: number) => ({
      role: 'tabpanel',
      id: `${id}-panel-${index}`,
      'aria-labelledby': `${id}-tab-${index}`,
      hidden: index !== current,
    }),
  }
}

/** A heading with pill tabs next to it, and the chosen content below. */
export function PillTabs({ title, tabs }: { title: ReactNode; tabs: Tab[] }) {
  const { listProps, tabProps, panelProps } = useTabs(tabs.length)
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 lg:mb-7">
        <h2 className="section-title">{title}</h2>
        {tabs.length > 1 && (
          <div {...listProps} className="flex gap-1 max-sm:-ms-1">
            {tabs.map((tab, index) => (
              <button key={tab.key} {...tabProps(index)} className="pill max-sm:px-3.5">
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {tabs.map((tab, index) => (
        <div key={tab.key} {...panelProps(index)} className="fade-in">
          {tab.content}
        </div>
      ))}
    </>
  )
}
