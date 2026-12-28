'use client'

import { useSyncExternalStore } from 'react'

import { addLine, parseCart, removeLines, setLineQuantity, type CartLine } from './cart-line'

const STORAGE_KEY = 'honeymoon.cart'
const EMPTY: CartLine[] = []

let lines: CartLine[] | undefined
const listeners = new Set<() => void>()

function read(): CartLine[] {
  if (lines) return lines
  try {
    lines = parseCart(localStorage.getItem(STORAGE_KEY))
  } catch {
    lines = EMPTY // Storage can be blocked. The cart then lasts for this visit only.
  }
  return lines
}

function write(next: CartLine[]) {
  lines = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // See read().
  }
  listeners.forEach((listener) => listener())
}

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return
  lines = parseCart(event.newValue)
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener('storage', onStorage)
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener('storage', onStorage)
  }
}

/** Undefined while rendering on the server, before the saved cart is known. */
export const useCartLines = () =>
  useSyncExternalStore<CartLine[] | undefined>(subscribe, read, () => undefined)

export const cart = {
  add: (line: CartLine) => write(addLine(read(), line)),
  setQuantity: (key: string, quantity: number) => write(setLineQuantity(read(), key, quantity)),
  remove: (...keys: string[]) => write(removeLines(read(), keys)),
  clear: () => write(EMPTY),
}
