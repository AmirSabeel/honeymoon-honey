'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, Check, Hexagon } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.includes('@')) {
      setSubmitted(true)
      toast({
        title: 'Welcome to Honeymoon · شهر العسل',
        description: 'Your 10% welcome code HONEY10 is ready for your first jar.',
      })
      setTimeout(() => {
        setSubmitted(false)
        setEmail('')
      }, 3600)
    }
  }

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-gradient-to-br from-honey-amber via-honey-amber to-honey-deep text-cream overflow-hidden"
    >
      {/* Floating hexagon silhouettes */}
      {[
        { left: '5%', top: '18%', size: 68, duration: 9 },
        { left: '86%', top: '14%', size: 54, duration: 8 },
        { left: '14%', top: '72%', size: 46, duration: 10 },
        { left: '89%', top: '68%', size: 78, duration: 11 },
      ].map((hex, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none opacity-15"
          style={{ left: hex.left, top: hex.top }}
          animate={{ y: [0, -24, 0], rotate: [0, 60, 0] }}
          transition={{ duration: hex.duration, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
        >
          <Hexagon
            className="text-cream"
            style={{ width: hex.size, height: hex.size }}
            strokeWidth={1.2}
          />
        </motion.div>
      ))}

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-obsidian/20 text-cream text-xs font-semibold uppercase tracking-[0.22em] mb-6"
          >
            <Mail className="w-3.5 h-3.5" />
            Join the Honey Club · انضم إلينا
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-6xl font-bold leading-tight mb-5"
          >
            Enjoy <span className="italic text-honey-soft">10% off</span> your first golden jar
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="text-cream/90 text-base md:text-lg mb-10 max-w-xl mx-auto"
          >
            Receive seasonal wildflower harvest alerts, rare KĀRE Mānuka UMF 25+ restocks,
            and curated gift-box offers straight to your inbox.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.22 }}
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-2.5 p-2 rounded-full bg-obsidian/25 backdrop-blur-md border border-cream/25 shadow-xl">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-transparent px-5 py-3 text-cream placeholder:text-cream/65 outline-none text-sm"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-obsidian text-honey-gold font-semibold text-sm hover:bg-cream hover:text-obsidian transition-colors shadow"
              >
                {submitted ? (
                  <>
                    <Check className="w-4 h-4" />
                    Subscribed!
                  </>
                ) : (
                  <>
                    Claim 10% Off
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </div>
            <p className="mt-4 text-xs text-cream/75">
              Zero spam — only pure harvest drops &amp; private reserve invitations.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

