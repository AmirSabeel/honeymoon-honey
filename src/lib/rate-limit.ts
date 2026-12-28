/**
 * Allows `limit` calls per key in each window. Counts live in memory, which is enough for the
 * single server this runs on.
 */
export function rateLimiter(limit: number, windowMs: number, now: () => number = Date.now) {
  const windows = new Map<string, { count: number; endsAt: number }>()

  return (key: string): boolean => {
    const time = now()
    for (const [other, window] of windows) if (window.endsAt <= time) windows.delete(other)

    const window = windows.get(key) ?? { count: 0, endsAt: time + windowMs }
    windows.set(key, window)
    window.count += 1
    return window.count <= limit
  }
}
