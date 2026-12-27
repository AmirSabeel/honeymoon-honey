import type { Locale } from '@/i18n/routing'
import { getHomepage } from '@/lib/catalog'
import { isOfferActive } from '@/lib/pricing'

import { Countdown } from './Countdown'

export async function OfferBar({ locale }: { locale: Locale }) {
  const { offer } = await getHomepage(locale)
  if (!offer?.text || !isOfferActive(offer)) return null
  return (
    <div className="bg-honey text-sm">
      <p className="wrap flex min-h-10 flex-wrap items-center justify-center gap-x-3 py-2 text-center">
        <span className="font-medium">{offer.text}</span>
        {offer.endsAt && <Countdown endsAt={offer.endsAt} />}
      </p>
    </div>
  )
}
