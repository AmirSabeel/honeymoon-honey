'use client'

import { Button, useField, useForm, useFormProcessing, useTranslation } from '@payloadcms/ui'

import { adminLocale, type OrderStatus } from '@/lib/order-status'

import { StatusBadge } from './StatusBadge'

const LABELS = {
  en: { whatsapp: 'Message on WhatsApp', confirmed: 'Confirm order', delivered: 'Mark as delivered', cancelled: 'Cancel order' },
  ar: { whatsapp: 'مراسلة عبر واتساب', confirmed: 'تأكيد الطلب', delivered: 'تم التوصيل', cancelled: 'إلغاء الطلب' },
}

const NEXT: Record<OrderStatus, ('confirmed' | 'delivered' | 'cancelled')[]> = {
  new: ['confirmed', 'cancelled'],
  confirmed: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: [],
}

/** The usual next steps in one click. The Status field stays for corrections. */
export function OrderActions({ whatsapp }: { whatsapp: string }) {
  const { i18n } = useTranslation()
  const locale = adminLocale(i18n.language)
  const labels = LABELS[locale]
  // The saved status, so choosing one in the Status field does not change the buttons before saving.
  const { value, initialValue } = useField<OrderStatus>({ path: 'status' })
  const status = initialValue ?? value
  const { submit } = useForm()
  const processing = useFormProcessing()

  return (
    <div className="hm-actions">
      {status && <StatusBadge status={status} locale={locale} />}
      {status &&
        NEXT[status].map((next) => (
          <Button
            key={next}
            buttonStyle={next === 'cancelled' ? 'secondary' : 'primary'}
            margin={false}
            disabled={processing}
            // Saves the whole form, so a staff note typed just before is kept.
            onClick={() => void submit({ overrides: { status: next } })}
          >
            {labels[next]}
          </Button>
        ))}
      <a href={whatsapp} target="_blank" rel="noreferrer" className="hm-whatsapp">
        {labels.whatsapp}
      </a>
    </div>
  )
}
