import type { Locale } from '@/i18n/routing'
import { getHomepage } from '@/lib/catalog'
import { isOfferActive } from '@/lib/pricing'

import { Countdown } from './Countdown'

export async function OfferBar({ locale }: { locale: Locale }) {
  const { offer } = await getHomepage(locale)
  if (!offer?.text || !isOfferActive(offer)) return null
  return (
    <div data-offer className="bg-forest text-[0.8125rem] text-white">
      <p className="wrap flex min-h-9 flex-wrap items-center justify-center gap-x-4 py-2 text-center">
        <span>{offer.text}</span>
        {offer.endsAt && (
          <span className="text-honey">
            <Countdown endsAt={offer.endsAt} />
          </span>
        )}
      </p>
    </div>
  )
}
