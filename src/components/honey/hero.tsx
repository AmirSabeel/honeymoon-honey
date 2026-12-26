'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Star, Hexagon, ShieldCheck, Sparkles } from 'lucide-react'

const headline = ['Pure', 'Golden', 'Honey']

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.16])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0])

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden bg-obsidian"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/images/hero-honey.jpg"
          alt="Pure golden wildflower honey dripping from wooden dipper"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/88 via-obsidian/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/65 via-transparent to-obsidian/95" />
      </motion.div>

      {/* Subtle floating hexagons */}
      {[
        { left: '6%', top: '22%', size: 42, delay: 0, duration: 8 },
        { left: '46%', top: '16%', size: 28, delay: 1.2, duration: 9 },
        { left: '14%', top: '76%', size: 30, delay: 2, duration: 10 },
        { left: '89%', top: '24%', size: 38, delay: 0.7, duration: 7.5 },
        { left: '62%', top: '82%', size: 24, delay: 1.6, duration: 8.5 },
      ].map((hex, i) => (
        <motion.div
          key={i}
          className="absolute z-10 pointer-events-none"
          style={{ left: hex.left, top: hex.top }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.35, 0.35, 0],
            y: [0, -28, 22, 0],
            rotate: [0, 60, 120],
          }}
          transition={{
            duration: hex.duration,
            delay: hex.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Hexagon
            className="text-honey-gold/50"
            style={{ width: hex.size, height: hex.size }}
            strokeWidth={1.2}
          />
        </motion.div>
      ))}

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 min-h-screen flex items-center"
      >
        <div className="container mx-auto px-4 md:px-8 pt-28 pb-24">
          <div className="max-w-3xl">
            {/* Left Copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-dark text-cream/90 text-xs uppercase tracking-[0.22em] mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-leaf animate-pulse" />
                <span>100% Pure · Raw &amp; Unheated</span>
                <span className="text-honey-gold font-arabic normal-case tracking-normal text-sm font-semibold">
                  شهر العسل
                </span>
              </motion.div>

              <h1 className="font-display font-black leading-[0.94] tracking-tight text-cream text-[clamp(3.2rem,8.5vw,7.4rem)]">
                {headline.map((word, i) => (
                  <span key={i} className="block overflow-hidden">
                    <motion.span
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      transition={{
                        delay: 0.4 + i * 0.14,
                        duration: 0.85,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block"
                    >
                      {i === 2 ? (
                        <span className="relative">
                          <span className="italic font-medium gradient-text-honey">{word}</span>
                          <motion.span
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 1.25, duration: 0.75 }}
                            className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-honey-gold to-honey-amber origin-left"
                          />
                        </span>
                      ) : (
                        word
                      )}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.15, duration: 0.7 }}
                className="mt-8 max-w-xl text-cream/85 text-base md:text-xl leading-relaxed"
              >
                From sunlit Anatolian wildflowers in Türkiye to ultra-rare New Zealand
                KĀRE Mānuka UMF 25+ — experience honey harvested the way nature intended.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.35, duration: 0.7 }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <motion.a
                  href="#collection"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-honey-gold text-obsidian font-semibold shadow-xl shadow-honey-amber/20 hover:bg-honey-soft transition-colors"
                >
                  Shop Collection
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.a>

                <motion.a
                  href="#manuka"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border-2 border-cream/30 text-cream font-semibold hover:border-honey-gold hover:text-honey-gold hover:bg-cream/5 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-honey-gold" />
                  KĀRE Mānuka Reserve
                </motion.a>
              </motion.div>

              {/* Trust strip */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.55, duration: 0.7 }}
                className="mt-12 flex flex-wrap items-center gap-6 md:gap-9"
              >
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-honey-gold fill-honey-gold" />
                    ))}
                  </div>
                  <span className="text-cream/85 text-sm">
                    <strong className="text-cream">4.9</strong> · 100% Pure Harvest
                  </span>
                </div>
                <div className="h-5 w-px bg-cream/20 hidden sm:block" />
                <div className="flex items-center gap-2 text-cream/85 text-sm">
                  <ShieldCheck className="w-4 h-4 text-leaf" />
                  <span>
                    <strong className="text-cream">UMF™ 20+ &amp; 25+</strong> Certified
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-cream/60 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-5 h-9 rounded-full border-2 border-cream/30 flex justify-center pt-1.5">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-honey-gold"
          />
        </div>
      </motion.div>

      {/* Smooth transition into cream section */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent z-10 pointer-events-none" />
    </section>
  )
}

