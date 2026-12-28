'use client'

import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

/** True once the page is scrolled down by more than this many pixels. */
export const useScrolled = (past: number) =>
  useSyncExternalStore(
    subscribe,
    () => window.scrollY > past,
    () => false,
  )
