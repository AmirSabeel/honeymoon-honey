'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Star, Coffee } from 'lucide-react'

const heroImage =
  'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1920&q=80'

// Animated word-by-word headline
const headline = ['Freshly', 'Roasted', 'Coffee']

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Parallax transforms
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden bg-espresso"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroImage}
          alt="Freshly roasted coffee beans"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/60 to-espresso/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-transparent to-espresso/40" />
      </motion.div>

      {/* Floating coffee beans */}
      {[
        { left: '8%', top: '20%', size: 36, delay: 0, duration: 7 },
        { left: '88%', top: '15%', size: 28, delay: 1, duration: 8 },
        { left: '15%', top: '70%', size: 24, delay: 2, duration: 9 },
        { left: '78%', top: '65%', size: 40, delay: 0.5, duration: 6.5 },
        { left: '50%', top: '85%', size: 22, delay: 1.5, duration: 7.5 },
        { left: '92%', top: '45%', size: 30, delay: 2.5, duration: 8.5 },
      ].map((bean, i) => (
        <motion.div
          key={i}
          className="absolute z-10 pointer-events-none"
          style={{ left: bean.left, top: bean.top }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.7, 0.7, 0],
            scale: [0, 1, 1, 0.8],
            y: [0, -40, 40, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: bean.duration,
            delay: bean.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Coffee
            className="text-tan/40"
            style={{ width: bean.size, height: bean.size }}
            strokeWidth={1.5}
          />
        </motion.div>
      ))}

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 min-h-screen flex items-center"
      >
        <div className="container mx-auto px-4 md:px-8 pt-28 pb-20">
          <div className="max-w-4xl">
            {/* Top eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-cream/90 text-xs uppercase tracking-[0.3em] mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-tan animate-pulse" />
              Crafted with love since 2014
            </motion.div>

            {/* Headline - word by word */}
            <h1 className="font-display font-black leading-[0.95] tracking-tight text-cream text-[clamp(3rem,9vw,8rem)]">
              {headline.map((word, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: 0.5 + i * 0.15,
                      duration: 0.9,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {i === 2 ? (
                      <span className="relative">
                        <span className="italic font-light text-tan">{word}</span>
                        <motion.span
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ delay: 1.4, duration: 0.8 }}
                          className="absolute -bottom-2 left-0 right-0 h-[3px] bg-tan origin-left"
                        />
                      </span>
                    ) : (
                      word
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Sub headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.7 }}
              className="mt-8 max-w-xl text-cream/80 text-lg md:text-xl leading-relaxed"
            >
              Savor the moment at our cozy coffee haven. Every cup tells a story —
              from sun-kissed bean farms to the perfect pour in your hands.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9, duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#categories"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-tan text-espresso font-semibold shadow-xl hover:bg-tan-light transition-colors"
              >
                Shop Now
                <motion.span
                  className="inline-block"
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                >
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.span>
              </motion.a>

              <motion.a
                href="#story"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full border-2 border-cream/30 text-cream font-semibold hover:border-cream hover:bg-cream/5 transition-colors"
              >
                Discover Our Story
              </motion.a>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2, duration: 0.7 }}
              className="mt-14 flex flex-wrap items-center gap-6 md:gap-10"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-tan fill-tan"
                    />
                  ))}
                </div>
                <span className="text-cream/80 text-sm">
                  <strong className="text-cream">4.9</strong> · 12k+ happy sippers
                </span>
              </div>
              <div className="h-6 w-px bg-cream/20" />
              <div className="text-cream/80 text-sm">
                <strong className="text-cream">100%</strong> ethically sourced beans
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-cream/60 text-xs uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-cream/30 flex justify-center pt-2">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-tan"
          />
        </div>
      </motion.div>

      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent z-10 pointer-events-none" />
    </section>
  )
}
