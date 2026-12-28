import { useTranslations } from 'next-intl'

import { WhatsAppIcon } from './icons'

/** Says how ordering works, right under the buy button. */
export function OrderNote() {
  const t = useTranslations('product')
  return (
    <p className="mt-4 flex items-center gap-3 rounded-2xl bg-mist px-4 py-3.5">
      <WhatsAppIcon className="size-5 shrink-0 text-leaf" />
      {t('orderNote')}
    </p>
  )
}
