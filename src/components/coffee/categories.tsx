'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const categories = [
  {
    name: 'Mocha',
    description: 'Rich espresso meets velvety chocolate for the perfect indulgence.',
    image:
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=80',
    tag: 'Most Loved',
  },
  {
    name: 'Americano',
    description: 'Pure, bold, and uncompromising — for those who love it strong.',
    image:
      'https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&w=900&q=80',
    tag: 'Classic',
  },
  {
    name: 'Cappuccino',
    description: 'Silky steamed milk crowned with a cloud of foam artistry.',
    image:
      'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=900&q=80',
    tag: 'Creamy',
  },
]

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Categories() {
  return (
    <section
      id="categories"
      className="relative py-24 md:py-32 bg-cream texture-noise overflow-hidden"
    >
      {/* Decorative coffee bean */}
      <motion.div
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-tan/15 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-coffee/10 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="inline-block px-4 py-1.5 rounded-full bg-coffee/10 text-coffee text-xs font-semibold uppercase tracking-[0.25em] mb-5"
            >
              Top Categories
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl md:text-6xl font-bold text-espresso leading-tight"
            >
              Find your <span className="italic text-coffee">perfect</span> brew
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-sm text-coffee/80 text-base md:text-lg leading-relaxed"
          >
            From bold espresso to silky cappuccino, our master roasters craft each cup
            to be an unforgettable ritual.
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
          {categories.map((cat, i) => (
            <motion.article
              key={cat.name}
              variants={item}
              whileHover={{ y: -10 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group relative bg-white rounded-3xl overflow-hidden coffee-shadow coffee-shadow-hover"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-cream/95 text-espresso text-[11px] font-semibold uppercase tracking-wider">
                    {cat.tag}
                  </span>
                </div>

                {/* Hover arrow */}
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  whileHover={{ scale: 1, rotate: 0 }}
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-tan text-espresso flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-50 transition-all duration-300"
                >
                  <ArrowUpRight className="w-5 h-5" strokeWidth={2.5} />
                </motion.div>

                {/* Bottom content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-3xl font-bold text-cream mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-cream/80 text-sm leading-relaxed max-h-0 group-hover:max-h-32 overflow-hidden transition-all duration-500">
                    {cat.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-tan text-sm font-semibold opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-300">
                    View More
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
