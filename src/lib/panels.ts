import type { QuickItem } from '@/components/site/ItemCard'

/** Lets any button open a panel that lives once in the layout. */
function panel<T = void>(name: string) {
  const type = `honeymoon:${name}`
  return {
    open: (detail: T) => window.dispatchEvent(new CustomEvent(type, { detail })),
    onOpen: (listener: (detail: T) => void) => {
      const handle = (event: Event) => listener((event as CustomEvent<T>).detail)
      window.addEventListener(type, handle)
      return () => window.removeEventListener(type, handle)
    },
  }
}

export const bagPanel = panel('open-bag')
export const searchPanel = panel('open-search')
export const quickViewPanel = panel<QuickItem>('quick-view')
