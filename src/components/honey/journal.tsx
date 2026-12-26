'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CalendarDays, Clock, X } from 'lucide-react'
import { JOURNAL_ARTICLES, type JournalArticle } from '@/lib/products'

export function Journal() {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null)

  return (
    <section
      id="journal"
      className="relative py-24 md:py-32 bg-cream honeycomb-pattern overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="inline-block px-4 py-1.5 rounded-full bg-honey-gold/20 text-honey-deep text-xs font-semibold uppercase tracking-[0.22em] mb-4"
            >
              Honey Journal · دليل العسل
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl md:text-6xl font-bold text-espresso leading-tight"
            >
              Wisdom from <span className="italic text-honey-amber">the hive</span>
            </motion.h2>
          </div>
          <p className="max-w-sm text-sm md:text-base text-espresso/70 leading-relaxed">
            Learn how to store, taste, and appreciate pure wildflower honey and
            certified UMF™ Mānuka every day.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {JOURNAL_ARTICLES.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => setActiveArticle(post)}
              className="group bg-white rounded-3xl overflow-hidden border border-cream-dark/80 honey-shadow honey-shadow-hover cursor-pointer flex flex-col"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden ${
                  post.imageFit === 'contain' ? 'bg-white p-4' : 'bg-obsidian'
                }`}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                    post.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                  }`}
                />
                {post.imageFit === 'cover' && (
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/35 to-transparent" />
                )}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-cream-light/95 text-espresso text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  {post.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1 border-t border-cream-dark/40">
                <div className="flex items-center gap-4 text-xs text-honey-deep/70 mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5 text-honey-amber" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-honey-amber" />
                    {post.readTime} read
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-espresso leading-snug mb-1 group-hover:text-honey-amber transition-colors">
                  {post.title}
                </h3>
                <p className="font-arabic text-xs font-semibold text-honey-amber/90 mb-3">
                  {post.arabicSubtitle}
                </p>
                <p className="text-sm text-espresso/70 leading-relaxed mb-5 flex-1">
                  {post.excerpt}
                </p>

                <div className="inline-flex items-center gap-2 text-honey-deep font-semibold text-sm group-hover:text-honey-amber transition-colors">
                  Read article
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-cream-light shadow-2xl border border-honey-gold/30"
            >
              <button
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 text-espresso hover:bg-honey-gold flex items-center justify-center shadow transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div
                className={`relative aspect-[16/9] overflow-hidden ${
                  activeArticle.imageFit === 'contain' ? 'bg-white p-6' : 'bg-obsidian'
                }`}
              >
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className={`w-full h-full ${
                    activeArticle.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                  }`}
                />
              </div>

              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 text-xs text-honey-deep/75 mb-3">
                  <span className="px-3 py-1 rounded-full bg-honey-gold/20 text-honey-deep font-bold uppercase tracking-wider">
                    {activeArticle.category}
                  </span>
                  <span>{activeArticle.date}</span>
                  <span>· {activeArticle.readTime} read</span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-bold text-espresso leading-snug">
                  {activeArticle.title}
                </h3>
                <p className="font-arabic text-sm font-bold text-honey-amber mt-1 mb-6">
                  {activeArticle.arabicSubtitle}
                </p>

                <div className="space-y-4 text-sm md:text-base text-espresso/80 leading-relaxed">
                  {activeArticle.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

