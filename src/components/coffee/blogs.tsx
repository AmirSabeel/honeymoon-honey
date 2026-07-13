'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays, Clock } from 'lucide-react'

const posts = [
  {
    title: 'The Art of the Perfect Pour: A Barista’s Diary',
    excerpt:
      'From bloom to brew ratio, we walk you through the small rituals that turn a morning cup into a meditation.',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80',
    date: 'Jul 5, 2026',
    readTime: '6 min',
    category: 'Brewing',
  },
  {
    title: 'Single-Origin Beans: Why Terroir Matters in Your Cup',
    excerpt:
      'A trip to our Ethiopian partner farm, where altitude, soil, and sunlight shape every cherry.',
    image:
      'https://images.unsplash.com/photo-1442550528053-c431ecb55509?auto=format&fit=crop&w=900&q=80',
    date: 'Jun 22, 2026',
    readTime: '8 min',
    category: 'Origins',
  },
  {
    title: 'Cold Brew Season: 5 Recipes for Lazy Summer Afternoons',
    excerpt:
      'Slow-steeped, silky, and refreshing — these recipes need patience but ask for almost nothing else.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    date: 'Jun 8, 2026',
    readTime: '5 min',
    category: 'Recipes',
  },
]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Blogs() {
  return (
    <section
      id="blog"
      className="relative py-24 md:py-32 bg-cream texture-noise overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="inline-block px-4 py-1.5 rounded-full bg-coffee/10 text-coffee text-xs font-semibold uppercase tracking-[0.25em] mb-5"
            >
              Latest Blogs
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl md:text-6xl font-bold text-espresso leading-tight"
            >
              Stories from <span className="italic text-coffee">the roastery</span>
            </motion.h2>
          </div>
          <motion.a
            href="#blog"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            whileHover={{ x: 5 }}
            className="inline-flex items-center gap-2 text-coffee font-semibold hover:text-espresso transition-colors group"
          >
            View all articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        {/* Posts */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {posts.map((post) => (
            <motion.article
              key={post.title}
              variants={item}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="group bg-white rounded-3xl overflow-hidden coffee-shadow coffee-shadow-hover cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/30 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-cream/95 text-espresso text-xs font-semibold uppercase tracking-wider">
                  {post.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-coffee/70 mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime} read
                  </span>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-espresso leading-snug mb-3 group-hover:text-coffee transition-colors">
                  {post.title}
                </h3>
                <p className="text-coffee/80 text-sm leading-relaxed mb-5">
                  {post.excerpt}
                </p>
                <div className="inline-flex items-center gap-2 text-coffee font-semibold text-sm">
                  Read more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
