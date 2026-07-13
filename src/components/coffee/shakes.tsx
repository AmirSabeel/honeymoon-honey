'use client'

import { motion } from 'framer-motion'
import { Plus, Star } from 'lucide-react'

const shakes = [
  {
    name: 'Strawberry Cloud',
    description: 'Fresh strawberries swirled with vanilla cream and a kiss of white chocolate.',
    price: 6.5,
    image:
      'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=900&q=80',
    rating: 4.9,
    color: 'from-pink-400 to-rose-500',
  },
  {
    name: 'Salted Caramel Dream',
    description: 'Silky caramel shake with sea salt flakes and a buttery shortbread rim.',
    price: 7.0,
    image:
      'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=900&q=80',
    rating: 5.0,
    color: 'from-amber-400 to-orange-500',
  },
  {
    name: 'Mocha Velvet',
    description: 'Double espresso blended with dark cocoa and chocolate shavings.',
    price: 7.5,
    image:
      'https://images.unsplash.com/photo-1600688640154-7b4fe60a0335?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    color: 'from-stone-600 to-amber-800',
  },
]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 50, rotateX: -10 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Shakes() {
  return (
    <section
      id="shakes"
      className="relative py-24 md:py-32 bg-espresso text-cream overflow-hidden"
    >
      {/* Glow accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-coffee/30 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-tan/15 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="inline-block px-4 py-1.5 rounded-full bg-tan/15 text-tan text-xs font-semibold uppercase tracking-[0.25em] mb-5"
          >
            Top Milk Shakes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-6xl font-bold leading-tight"
          >
            Shake up your <span className="italic text-tan">afternoon</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-5 text-cream/70 text-base md:text-lg"
          >
            Thick, dreamy, and impossibly indulgent — these are the shakes people
            drive across town for.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {shakes.map((shake) => (
            <motion.article
              key={shake.name}
              variants={item}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 280, damping: 18 }}
              className="group relative rounded-3xl overflow-hidden bg-espresso/60 border border-tan/15 backdrop-blur-sm"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={shake.image}
                  alt={shake.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${shake.color} opacity-30 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent" />

                {/* Rating */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-dark text-cream text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-tan text-tan" />
                  {shake.rating.toFixed(1)}
                </div>

                {/* Price tag */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
                  className="absolute bottom-4 left-4 w-16 h-16 rounded-full bg-tan text-espresso flex flex-col items-center justify-center shadow-xl"
                >
                  <span className="text-[10px] uppercase tracking-wider opacity-70">From</span>
                  <span className="font-display text-xl font-bold leading-none">
                    ${shake.price.toFixed(2)}
                  </span>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold mb-2">{shake.name}</h3>
                <p className="text-cream/70 text-sm leading-relaxed mb-5 min-h-[3.5rem]">
                  {shake.description}
                </p>
                <button className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-tan text-espresso font-semibold hover:bg-cream transition-colors group/btn">
                  <Plus className="w-4 h-4 group-hover/btn:rotate-90 transition-transform duration-300" />
                  Buy Now
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
