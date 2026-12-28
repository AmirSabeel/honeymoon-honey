'use client'

import type { ReactNode } from 'react'

import { usePathname } from '@/i18n/navigation'
import { useScrolled } from '@/lib/use-scrolled'

const FLOAT_UNTIL = 40

/** On computers the bar floats over the homepage photo, then turns into a full-width sticky bar. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const home = usePathname() === '/'
  const scrolled = useScrolled(FLOAT_UNTIL)
  return (
    <header
      data-floating={(home && !scrolled) || undefined}
      className={`group/header sticky top-0 z-40 h-15.5 lg:h-15 ${home ? 'lg:-mb-15' : ''}`}
    >
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-forest-deep/50 opacity-0 transition-opacity duration-350 group-has-[[data-mega][data-open]]/header:opacity-100"
      />
      <div className="h-full bg-forest-deep text-white transition-[margin,translate,border-radius] duration-350 ease-out-soft lg:group-data-floating/header:mx-[max(2rem,calc((100%-68rem)/2))] lg:group-data-floating/header:translate-y-5 lg:group-data-floating/header:rounded-[0.625rem] lg:has-[[data-mega][data-open]]:rounded-b-none!">
        {children}
      </div>
    </header>
  )
}
