import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'

export default function NotFound() {
  const t = useTranslations('notFound')
  return (
    <div className="wrap py-28 text-center">
      <h1 className="page-title">{t('title')}</h1>
      <p className="mt-3 text-muted">{t('text')}</p>
      <Link href="/shop" className="btn-primary mt-8">
        {t('action')}
      </Link>
    </div>
  )
}
