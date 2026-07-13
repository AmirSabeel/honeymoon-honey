'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, Check } from 'lucide-react'
import { Coffee } from 'lucide-react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.includes('@')) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setEmail('')
      }, 3500)
    }
  }

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-coffee text-cream overflow-hidden"
    >
      {/* Floating beans */}
      {[
        { left: '5%', top: '20%', size: 60, duration: 8 },
        { left: '85%', top: '15%', size: 50, duration: 7 },
        { left: '15%', top: '75%', size: 40, duration: 9 },
        { left: '90%', top: '70%', size: 70, duration: 10 },
      ].map((bean, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none opacity-15"
          style={{ left: bean.left, top: bean.top }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: bean.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        >
          <Coffee
            className="text-cream"
            style={{ width: bean.size, height: bean.size }}
            strokeWidth={1.2}
          />
        </motion.div>
      ))}

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tan/20 text-tan text-xs font-semibold uppercase tracking-[0.25em] mb-6"
          >
            <Mail className="w-3.5 h-3.5" />
            Stay in the loop
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-6xl font-bold leading-tight mb-5"
          >
            Get a <span className="italic text-tan">free croissant</span> on your first visit
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-cream/80 text-base md:text-lg mb-10"
          >
            Join 12,000+ coffee lovers for early access to new roasts, secret menu drops,
            and cozy weekend events. No spam — just good mornings.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-full bg-cream/10 backdrop-blur-sm border border-cream/20">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-transparent px-5 py-3 text-cream placeholder:text-cream/50 outline-none"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-tan text-espresso font-semibold hover:bg-cream transition-colors"
              >
                {submitted ? (
                  <>
                    <Check className="w-4 h-4" />
                    You're in!
                  </>
                ) : (
                  <>
                    Claim my croissant
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </div>
            <p className="mt-4 text-xs text-cream/60">
              By subscribing you agree to our friendly{' '}
              <a href="#" className="underline hover:text-tan">privacy policy</a>.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
