'use client'

import { Coffee } from 'lucide-react'

const items = [
  'Espresso',
  'Cappuccino',
  'Latte',
  'Mocha',
  'Americano',
  'Macchiato',
  'Flat White',
  'Cold Brew',
  'Pour Over',
]

export function Marquee() {
  return (
    <section className="relative py-6 md:py-8 bg-coffee text-cream overflow-hidden border-y border-espresso/30">
      <div className="flex overflow-hidden whitespace-nowrap">
        {/* Two copies for seamless loop */}
        <div className="flex animate-marquee items-center">
          {[...items, ...items].map((item, i) => (
            <div key={i} className="flex items-center">
              <span className="mx-6 md:mx-10 font-display text-2xl md:text-4xl font-semibold italic">
                {item}
              </span>
              <Coffee className="w-5 h-5 md:w-7 md:h-7 text-tan shrink-0" strokeWidth={2} />
            </div>
          ))}
        </div>
        <div className="flex animate-marquee items-center" aria-hidden>
          {[...items, ...items].map((item, i) => (
            <div key={i} className="flex items-center">
              <span className="mx-6 md:mx-10 font-display text-2xl md:text-4xl font-semibold italic">
                {item}
              </span>
              <Coffee className="w-5 h-5 md:w-7 md:h-7 text-tan shrink-0" strokeWidth={2} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
