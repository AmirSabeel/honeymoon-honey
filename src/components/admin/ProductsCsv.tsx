'use client'

import { Button, toast, useTranslation } from '@payloadcms/ui'
import { useRouter } from 'next/navigation'
import { useRef, useState, type ChangeEvent } from 'react'

const LABELS = {
  en: {
    import: 'Import CSV',
    importing: 'Importing…',
    export: 'Export CSV',
    done: (created: number, updated: number) => `${created} added, ${updated} updated`,
    failed: 'Import failed. Nothing was changed.',
    more: (count: number) => `and ${count} more`,
  },
  ar: {
    import: 'استيراد CSV',
    importing: 'جارٍ الاستيراد…',
    export: 'تصدير CSV',
    done: (created: number, updated: number) => `تمت إضافة ${created} وتحديث ${updated}`,
    failed: 'فشل الاستيراد. لم يتغير شيء.',
    more: (count: number) => `و${count} أخرى`,
  },
}

const MAX_ERRORS_SHOWN = 6

export function ProductsCsv() {
  const { i18n } = useTranslation()
  const labels = i18n.language === 'ar' ? LABELS.ar : LABELS.en
  const router = useRouter()
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setBusy(true)
    try {
      const body = new FormData()
      body.append('file', file)
      const response = await fetch('/api/products/import-csv', { method: 'POST', body })
      const result = await response.json()
      if (response.ok) {
        toast.success(labels.done(result.created, result.updated))
        router.refresh()
        return
      }
      const errors: string[] = result.errors ?? [labels.failed]
      const shown = errors.slice(0, MAX_ERRORS_SHOWN)
      if (errors.length > shown.length) shown.push(labels.more(errors.length - shown.length))
      toast.error(shown.join('\n'), { duration: 15000, style: { whiteSpace: 'pre-line' } })
    } catch {
      toast.error(labels.failed)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{ display: 'flex', gap: 'var(--base)', marginBlockEnd: 'var(--base)' }}>
      <input ref={input} type="file" accept=".csv,text/csv" hidden onChange={handleFile} />
      <Button
        buttonStyle="secondary"
        size="small"
        margin={false}
        disabled={busy}
        onClick={() => input.current?.click()}
      >
        {busy ? labels.importing : labels.import}
      </Button>
      <Button
        buttonStyle="secondary"
        size="small"
        margin={false}
        el="anchor"
        url="/api/products/export-csv"
      >
        {labels.export}
      </Button>
    </div>
  )
}
