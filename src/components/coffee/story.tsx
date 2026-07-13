'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Leaf, Heart, Award, Clock } from 'lucide-react'

const stats = [
  { value: 12, suffix: '+', label: 'Years of Roasting', icon: Clock },
  { value: 850, suffix: 'K', label: 'Cups Served', icon: Heart },
  { value: 27, suffix: '', label: 'Bean Origins', icon: Leaf },
  { value: 14, suffix: '', label: 'Awards Won', icon: Award },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1800
    const start = performance.now()
    let raf: number

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setDisplay(Math.round(value * eased))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

export function Story() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['-10%', '15%'])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05])

  return (
    <section
      id="story"
      ref={ref}
      className="relative py-24 md:py-32 bg-cream-light overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden coffee-shadow">
              <motion.img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80"
                alt="Our coffee story"
                style={{ y: imageY, scale: imageScale }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, type: 'spring' }}
              className="absolute -bottom-6 -right-4 md:-right-8 w-32 h-32 md:w-40 md:h-40 rounded-full bg-tan flex flex-col items-center justify-center text-center shadow-2xl"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <path
                      id="circle-path"
                      d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-espresso text-[9px] font-semibold uppercase tracking-[0.25em]">
                    <textPath href="#circle-path">
                      Since 2014 · Brewed Fresh Daily · Since 2014 ·
                    </textPath>
                  </text>
                </svg>
              </motion.div>
              <div className="font-display text-3xl md:text-4xl font-bold text-espresso">
                100%
              </div>
              <div className="text-[10px] uppercase tracking-widest text-espresso/70 font-semibold">
                Arabica
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              className="inline-block px-4 py-1.5 rounded-full bg-coffee/10 text-coffee text-xs font-semibold uppercase tracking-[0.25em] mb-5"
            >
              Our Story
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl md:text-5xl font-bold text-espresso leading-tight mb-6"
            >
              A ritual born from <span className="italic text-coffee">passion</span> &amp; patience
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-coffee/80 text-base md:text-lg leading-relaxed mb-5"
            >
              It started with a tiny roaster, a hand-me-down espresso machine, and a stubborn
              belief that coffee should taste like the place it came from. We travel to the farms,
              shake the hands that pick the cherries, and roast in small batches so every cup
              carries the warmth of a real hello.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-coffee/80 text-base md:text-lg leading-relaxed mb-10"
            >
              No shortcuts. No burnt beans hiding behind sugar. Just coffee the way it was
              meant to be — honest, fragrant, and impossibly cozy.
            </motion.p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-tan/20 text-coffee flex items-center justify-center mb-3 group-hover:bg-tan group-hover:text-espresso transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <div className="font-display text-3xl md:text-4xl font-bold text-espresso">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs uppercase tracking-wider text-coffee/70 mt-1 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
