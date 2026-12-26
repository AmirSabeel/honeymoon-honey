'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import {
  Sparkles,
  Award,
  Droplets,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'
import { HONEY_PRODUCTS, formatPrice, getDefaultVariant } from '@/lib/products'
import { useCart } from './cart-context'

export function SidrShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const { openProductModal, currency } = useCart()

  const sidrProduct =
    HONEY_PRODUCTS.find((p) => p.id === 'sidr-honey') ?? HONEY_PRODUCTS[0]
  const wildflowerProduct =
    HONEY_PRODUCTS.find((p) => p.id === 'wildflower-honey') ?? HONEY_PRODUCTS[1]
  const wildflowerDefault = getDefaultVariant(wildflowerProduct)

  const activeVariant = getDefaultVariant(sidrProduct)

  // Scroll-linked subtle parallax for the floating Sidr jar
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const jarScrollY = useTransform(scrollYProgress, [0, 1], [36, -36])
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-25, 45])

  // Cursor-reactive 3D tilt on the jar stage
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springConfig = { stiffness: 180, damping: 20, mass: 0.6 }
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), springConfig)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="sidr"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-gradient-to-b from-cream-light via-cream to-cream-light overflow-hidden"
    >
      {/* Subtle warm radial glow behind the showcase */}
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-[520px] h-[520px] rounded-full bg-honey-gold/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 left-10 w-[340px] h-[340px] rounded-full bg-honey-amber/12 blur-[100px]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* === Part 1: Animated Floating Sidr Honey Stage === */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Copy + Size/Quantity Controls */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <motion.span
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-obsidian text-honey-gold text-xs font-semibold uppercase tracking-[0.22em] mb-5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Featured Harvest · {activeVariant.label}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl md:text-6xl font-bold text-espresso leading-[1.04]"
            >
              Royal <span className="italic text-honey-amber">Sidr</span> Honey
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-wrap items-center gap-2.5 text-2xl md:text-3xl font-bold text-honey-deep mt-2 mb-4"
            >
              <span dir="rtl" className="font-arabic">عسل السدر</span>
              <span className="text-honey-gold">·</span>
              <span dir="rtl" className="font-arabic">شهر العسل</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="text-espresso/75 text-base md:text-lg leading-relaxed max-w-xl mb-8"
            >
              Deep reddish-amber, luxuriously thick, and rich with warm caramel and blossom
              notes. Our signature <strong>1kg Sidr Honey</strong> glass jar is bottled pure and
              unheated for daily vitality and unforgettable gifting.
            </motion.p>

            {/* Clean minimal tasting notes */}
            <div className="flex flex-wrap gap-2 mb-9">
              {sidrProduct.tastingNotes.map((note) => (
                <span
                  key={note}
                  className="px-4 py-1.5 rounded-full bg-white/80 border border-honey-gold/30 text-sm font-medium text-espresso"
                >
                  {note}
                </span>
              ))}
            </div>

            <button
              onClick={() => openProductModal(sidrProduct, activeVariant.id)}
              className="group inline-flex items-center gap-2.5 text-sm font-bold text-espresso hover:text-honey-amber transition-colors"
            >
              <span className="border-b-2 border-honey-gold pb-0.5">
                Explore Jar &amp; Sizes
              </span>
              <ArrowRight className="w-4 h-4 text-honey-amber group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Animated Floating Transparent Sidr PNG Stage */}
          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => openProductModal(sidrProduct, activeVariant.id)}
            style={{ perspective: 1100 }}
            className="lg:col-span-6 order-1 lg:order-2 relative flex items-center justify-center min-h-[430px] sm:min-h-[540px] select-none cursor-pointer"
          >
            {/* Outer slowly rotating dashed golden halo */}
            <motion.div
              style={{ rotate: ringRotate }}
              className="absolute w-[310px] h-[310px] sm:w-[420px] sm:h-[420px] rounded-full border border-dashed border-honey-amber/40 pointer-events-none"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[260px] h-[260px] sm:w-[350px] sm:h-[350px] rounded-full border border-honey-gold/30 pointer-events-none"
            >
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-honey-gold shadow-[0_0_16px_rgba(244,166,29,0.9)]" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-honey-amber/80" />
            </motion.div>

            {/* Warm radial pedestal glow */}
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] rounded-full bg-gradient-to-br from-honey-gold/45 via-honey-amber/25 to-transparent blur-2xl pointer-events-none"
            />

            {/* Floating golden droplets */}
            {[
              { x: '16%', y: '20%', size: 12, delay: 0, dur: 4.2 },
              { x: '82%', y: '18%', size: 10, delay: 0.9, dur: 5 },
              { x: '12%', y: '72%', size: 8, delay: 1.6, dur: 4.6 },
              { x: '84%', y: '68%', size: 14, delay: 0.4, dur: 5.4 },
            ].map((dot, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full bg-gradient-to-br from-honey-soft via-honey-gold to-honey-amber shadow-lg pointer-events-none"
                style={{ left: dot.x, top: dot.y, width: dot.size, height: dot.size }}
                animate={{ y: [0, -18, 0], opacity: [0.65, 1, 0.65] }}
                transition={{ duration: dot.dur, delay: dot.delay, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}

            {/* 3D Tilt + Scroll Parallax + Levitating Sidr PNG */}
            <motion.div
              style={{ y: jarScrollY, rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative z-10 flex flex-col items-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <motion.img
                  src="/images/sidr-honey.png"
                  alt="Honeymoon Royal Sidr Honey jar"
                  animate={{ y: [0, -14, 0], rotate: [-1.4, 1.4, -1.4] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-[270px] sm:w-[360px] md:w-[400px] h-auto object-contain drop-shadow-[0_32px_45px_rgba(124,71,6,0.38)]"
                />
              </motion.div>

              {/* Dynamic floor contact shadow breathing with jar float */}
              <motion.div
                animate={{ scaleX: [1, 0.84, 1], opacity: [0.35, 0.2, 0.35] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-44 sm:w-56 h-5 rounded-full bg-honey-deep/45 blur-md -mt-4 pointer-events-none"
              />
            </motion.div>

            {/* Floating callout badge: Top Left */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="hidden sm:block absolute top-14 left-0 md:left-4 z-20"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-honey-gold/30"
              >
                <div className="w-9 h-9 rounded-xl bg-honey-gold/20 text-honey-amber flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <div className="text-[10px] uppercase tracking-wider text-honey-deep/70 font-semibold">
                    Royal Grade
                  </div>
                  <div className="font-display font-bold text-sm text-espresso">
                    Pure Sidr Nectar
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating callout badge: Bottom Right */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="hidden sm:block absolute bottom-20 right-2 md:right-8 z-20"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-obsidian/95 text-cream shadow-xl border border-honey-gold/40 whitespace-nowrap"
              >
                <div className="w-9 h-9 rounded-xl bg-honey-gold/20 text-honey-gold flex items-center justify-center shrink-0">
                  <Droplets className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <div className="text-[10px] uppercase tracking-wider text-honey-gold font-semibold">
                    Selected Size
                  </div>
                  <div className="flex items-center gap-1.5 font-bold text-sm text-cream">
                    <span dir="rtl" className="font-arabic">عسل السدر</span>
                    <span className="text-honey-gold">·</span>
                    <span dir="ltr" className="tabular-nums">{activeVariant.label}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* === Part 2: Editorial Hands Presenting Pure Wild Flower Honey === */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mt-20 md:mt-24 rounded-[2.25rem] bg-white border border-cream-dark/90 honey-shadow overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Copy side */}
            <div className="lg:col-span-5 p-8 md:p-12 order-2 lg:order-1">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-leaf/12 text-leaf-dark text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                Presented with Pride
              </span>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-espresso leading-tight mb-3">
                Hand-selected for <span className="italic text-honey-amber">pure trust</span>
              </h3>
              <p className="flex flex-wrap items-center gap-2 text-base font-bold text-honey-amber mb-4">
                <span dir="rtl" className="font-arabic">عسل أزهار برية نقي</span>
                <span className="text-honey-deep/40">·</span>
                <span dir="ltr" className="text-xs font-semibold text-honey-deep/80">
                  250g · 500g · 850g · 1kg
                </span>
              </p>
              <p className="text-sm md:text-base text-espresso/75 leading-relaxed mb-7">
                From the kraft-wrapped lid and tied twine to the golden Turkish wildflower
                nectar inside, every jar is prepared to be held, shared, and gifted.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => openProductModal(wildflowerProduct, wildflowerDefault.id)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-honey-gold text-obsidian text-sm font-bold hover:bg-obsidian hover:text-cream transition-colors shadow-md"
                >
                  Choose Size &amp; Buy · {formatPrice(wildflowerDefault.priceQAR, currency)}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Hands image side */}
            <div
              onClick={() => openProductModal(wildflowerProduct, wildflowerDefault.id)}
              className="lg:col-span-7 relative h-[320px] sm:h-[380px] lg:h-[420px] overflow-hidden bg-white order-1 lg:order-2 cursor-pointer"
            >
              <img
                src="/images/wildflower-hands.jpg"
                alt="Hands presenting Honeymoon Pure Wild Flower Honey 850g jar"
                className="w-full h-full object-cover object-[70%_40%] scale-[1.08] transition-transform duration-700 hover:scale-[1.12]"
              />
              <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
