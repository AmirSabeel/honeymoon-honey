'use client'

import { useTranslations } from 'next-intl'

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useTranslations('error')
  return (
    <div className="wrap py-28 text-center">
      <h1 className="page-title">{t('title')}</h1>
      <button type="button" onClick={reset} className="btn-primary mt-8">
        {t('action')}
      </button>
    </div>
  )
}
