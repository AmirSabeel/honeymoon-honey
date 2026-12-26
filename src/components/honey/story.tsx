'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Leaf, ShieldCheck, Globe2, Award, Droplets } from 'lucide-react'

const stats = [
  { value: 100, suffix: '%', label: 'Pure & Natural', icon: Leaf },
  { value: 25, suffix: '+', label: 'Peak UMF™ Grade', icon: Award },
  { value: 850, suffix: 'g', label: 'Wildflower Jar', icon: Droplets },
  { value: 2, suffix: '', label: 'Iconic Origins', icon: Globe2 },
]

const pillars = [
  {
    title: 'Raw & Unheated',
    description: 'Bottled gently without industrial overheating so delicate floral enzymes remain intact.',
  },
  {
    title: 'Natural Crystallization',
    description: 'True wildflower honey naturally thickens over time — our proud hallmark of authenticity.',
  },
  {
    title: 'Certified Origin',
    description: 'Directly selected from trusted apiaries in Türkiye and UMF™-certified New Zealand hives.',
  },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1600
    const start = performance.now()
    let raf: number

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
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

  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '10%'])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.02, 1.08])

  return (
    <section
      id="story"
      ref={ref}
      className="relative py-24 md:py-32 bg-cream-light overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left: Parallax Editorial Photo */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden honey-shadow">
              <motion.img
                src="/images/story-honeycomb.jpg"
                alt="Golden raw honeycomb glistening in warm morning sunlight"
                style={{ y: imageY, scale: imageScale }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-transparent" />
            </div>

            {/* Rotating Purity Seal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, type: 'spring' }}
              className="absolute -bottom-6 -right-3 md:-right-7 w-32 h-32 md:w-40 md:h-40 rounded-full bg-honey-gold flex flex-col items-center justify-center text-center shadow-2xl border-4 border-cream-light"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <path
                      id="honey-circle-path"
                      d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-obsidian text-[8.5px] font-bold uppercase tracking-[0.22em]">
                    <textPath href="#honey-circle-path">
                      Pure Natural Honey · Raw &amp; Unheated · Pure Natural ·
                    </textPath>
                  </text>
                </svg>
              </motion.div>
              <div className="font-display text-3xl md:text-4xl font-bold text-obsidian leading-none">
                100%
              </div>
              <div className="text-[10px] uppercase tracking-widest text-obsidian/80 font-bold mt-0.5">
                Pure Honey
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Story Copy */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-leaf/12 text-leaf-dark text-xs font-semibold uppercase tracking-[0.22em] mb-5"
            >
              <Leaf className="w-3.5 h-3.5" />
              Our Story · قصتنا
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl md:text-5xl font-bold text-espresso leading-tight mb-6"
            >
              Honest honey, from <span className="italic text-honey-amber">wild meadows</span> to your table
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-espresso/75 text-base md:text-lg leading-relaxed mb-4"
            >
              At <strong className="text-espresso">Honeymoon (شهر العسل)</strong>, we believe real honey
              needs no disguise. Every jar begins with thriving hives foraging untouched seasonal
              blossoms — from the sunlit wildflower hills of Türkiye to the pristine native Mānuka
              forests of New Zealand.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="text-espresso/75 text-base md:text-lg leading-relaxed mb-8"
            >
              Whether you drizzle our 850g Pure Wild Flower Honey with its classic wooden dipper,
              spread creamy Natural Raw Honey every morning, or savor certified KĀRE Mānuka UMF 20+
              and UMF 25+, you taste pure nature in every spoonful.
            </motion.p>

            {/* 3 Purity Pillars */}
            <div className="space-y-3 mb-10">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white border border-cream-dark/70"
                >
                  <div className="w-8 h-8 rounded-lg bg-honey-gold/20 text-honey-amber flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-espresso text-base leading-snug">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-espresso/70 leading-relaxed mt-0.5">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-4 border-t border-cream-dark">
              {stats.map((stat, i) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                  >
                    <Icon className="w-4 h-4 text-honey-amber mb-2" strokeWidth={2.2} />
                    <div className="font-display text-3xl font-bold text-espresso leading-none">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-[11px] uppercase tracking-wider text-honey-deep/75 mt-1.5 font-semibold">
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

