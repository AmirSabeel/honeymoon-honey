'use client'

import { Hexagon } from 'lucide-react'

const items = [
  { label: 'Royal Sidr Honey · 1kg', arabic: false },
  { label: 'عسل السدر الملكي', arabic: true },
  { label: 'Pure Wild Flower Honey', arabic: false },
  { label: 'عسل أزهار برية نقي', arabic: true },
  { label: 'Natural Raw Honey', arabic: false },
  { label: 'عسل طبيعي', arabic: true },
  { label: 'KĀRE Mānuka UMF 20+', arabic: false },
  { label: 'KĀRE Mānuka UMF 25+', arabic: false },
  { label: '100% Pure New Zealand', arabic: false },
  { label: 'شهر العسل', arabic: true },
  { label: 'Honeymoon', arabic: false },
]

export function Marquee() {
  return (
    <section className="relative py-5 md:py-6 bg-honey-gold text-obsidian overflow-hidden border-y border-honey-amber/50">
      <div className="flex overflow-hidden whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex animate-marquee items-center shrink-0"
          >
            {items.map((item, i) => (
              <div key={`${copy}-${i}`} className="flex items-center">
                <span
                  dir={item.arabic ? 'rtl' : 'ltr'}
                  className={`mx-6 md:mx-10 text-xl md:text-3xl font-bold ${
                    item.arabic ? 'font-arabic tracking-normal' : 'font-display italic'
                  }`}
                >
                  {item.label}
                </span>
                <Hexagon className="w-5 h-5 text-obsidian/60 fill-obsidian/10 shrink-0" strokeWidth={2} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

