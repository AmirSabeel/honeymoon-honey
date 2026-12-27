'use client'

import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useEffect, useSyncExternalStore } from 'react'

function subscribe(onTick: () => void) {
  const timer = setInterval(onTick, 1000)
  return () => clearInterval(timer)
}
const currentSecond = () => Math.floor(Date.now() / 1000)

const pad = (value: number) => String(value).padStart(2, '0')

export function Countdown({ endsAt }: { endsAt: string }) {
  const t = useTranslations('offer')
  const router = useRouter()
  const now = useSyncExternalStore(subscribe, currentSecond, () => null)
  const left = now === null ? null : Math.max(0, Math.floor(Date.parse(endsAt) / 1000) - now)
  const ended = left === 0

  useEffect(() => {
    if (ended) router.refresh()
  }, [ended, router])

  // The server does not know the visitor's clock, so the space is held until the page is live.
  if (left === null) return <span className="invisible tabular-nums">00d 00h 00m 00s</span>

  return (
    <span role="timer" className="font-semibold tabular-nums">
      {t('endsIn')}{' '}
      {t('remaining', {
        days: String(Math.floor(left / 86400)),
        hours: pad(Math.floor(left / 3600) % 24),
        minutes: pad(Math.floor(left / 60) % 60),
        seconds: pad(left % 60),
      })}
    </span>
  )
}
