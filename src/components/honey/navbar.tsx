'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { ShoppingBag, Menu, X } from 'lucide-react'
import type { CurrencyCode } from '@/lib/products'
import { useCart } from './cart-context'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Sidr', href: '#sidr' },
  { label: 'Collection', href: '#collection' },
  { label: 'Story', href: '#story' },
  { label: 'Mānuka', href: '#manuka' },
  { label: 'Journal', href: '#journal' },
]

function CurrencyToggle({
  currency,
  onChange,
  scrolled,
}: {
  currency: CurrencyCode
  onChange: (c: CurrencyCode) => void
  scrolled: boolean
}) {
  return (
    <div
      role="group"
      aria-label="Currency switcher"
      className={`inline-flex items-center p-0.5 rounded-full text-[11px] font-bold border transition-colors ${
        scrolled
          ? 'bg-cream-dark/60 border-cream-dark text-espresso'
          : 'bg-cream/10 border-cream/25 text-cream backdrop-blur-md'
      }`}
    >
      {(['QAR', 'USD'] as CurrencyCode[]).map((code) => {
        const active = currency === code
        return (
          <button
            key={code}
            onClick={() => onChange(code)}
            className={`px-2.5 py-1 rounded-full transition-all ${
              active
                ? scrolled
                  ? 'bg-obsidian text-honey-gold shadow-sm'
                  : 'bg-honey-gold text-obsidian shadow-sm'
                : 'opacity-75 hover:opacity-100'
            }`}
          >
            {code}
          </button>
        )
      })}
    </div>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()
  const { totalCount, openCart, currency, setCurrency } = useCart()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 48)
  })

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-cream/92 backdrop-blur-xl border-b border-cream-dark/80 shadow-[0_8px_30px_-12px_rgba(124,71,6,0.18)]'
            : 'py-5 bg-gradient-to-b from-obsidian/70 to-transparent'
        }`}
      >
        <nav className="container mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="w-11 h-11 rounded-2xl bg-white p-1 shadow-md ring-1 ring-honey-gold/30 overflow-hidden shrink-0">
              <img
                src="/images/honeymoon-logo.jpg"
                alt="Honeymoon شهر العسل logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-display font-bold text-xl tracking-tight transition-colors ${
                  scrolled ? 'text-espresso' : 'text-cream'
                }`}
              >
                Honeymoon
              </span>
              <span
                className={`font-arabic text-xs font-semibold tracking-wide transition-colors ${
                  scrolled ? 'text-honey-amber' : 'text-honey-gold'
                }`}
              >
                شهر العسل
              </span>
            </div>
          </motion.a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
              >
                <a
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors group ${
                    scrolled
                      ? 'text-espresso/80 hover:text-espresso'
                      : 'text-cream/85 hover:text-cream'
                  }`}
                >
                  {link.label}
                  <span className="absolute left-1/2 -translate-x-1/2 bottom-1 w-0 h-[2px] bg-honey-gold transition-all duration-300 group-hover:w-3/4" />
                </a>
              </motion.li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div className="hidden sm:block">
              <CurrencyToggle
                currency={currency}
                onChange={setCurrency}
                scrolled={scrolled}
              />
            </div>

            <motion.button
              onClick={() => openCart('bag')}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Open shopping bag"
              className={`relative flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                scrolled
                  ? 'bg-cream-dark/70 text-espresso hover:bg-honey-gold/30'
                  : 'bg-cream/10 text-cream hover:bg-cream/20 border border-cream/20'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-honey-gold text-obsidian text-[11px] font-bold flex items-center justify-center shadow">
                  {totalCount}
                </span>
              )}
            </motion.button>

            <motion.a
              href="#collection"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`hidden md:inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-md ${
                scrolled
                  ? 'bg-obsidian text-cream hover:bg-honey-amber hover:text-obsidian'
                  : 'bg-honey-gold text-obsidian hover:bg-honey-soft'
              }`}
            >
              Shop Honey
            </motion.a>

            <button
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                scrolled
                  ? 'hover:bg-honey-gold/20 text-espresso'
                  : 'bg-cream/10 text-cream border border-cream/20'
              }`}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-obsidian/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="absolute top-0 right-0 bottom-0 w-[80%] max-w-sm bg-cream-light p-6 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white p-1 shadow-sm ring-1 ring-honey-gold/30 overflow-hidden">
                    <img
                      src="/images/honeymoon-logo.jpg"
                      alt="Honeymoon logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="leading-none">
                    <span className="font-display font-bold text-lg text-espresso block">Honeymoon</span>
                    <span className="font-arabic text-xs font-semibold text-honey-amber">شهر العسل</span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-cream-dark text-espresso"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Currency switcher in mobile menu */}
              <div className="flex items-center justify-between mb-6 p-3 rounded-2xl bg-white border border-cream-dark">
                <span className="text-xs font-semibold text-honey-deep">Currency</span>
                <CurrencyToggle currency={currency} onChange={setCurrency} scrolled />
              </div>

              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.04 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 px-4 rounded-xl text-base font-medium text-espresso hover:bg-honey-gold/15 transition"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <button
                onClick={() => {
                  setMobileOpen(false)
                  openCart('bag')
                }}
                className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-obsidian text-cream font-semibold shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" />
                View Bag ({totalCount})
              </button>

              <div className="mt-auto pt-8 text-xs text-honey-deep/70">
                Doha, Qatar · Free delivery on orders over 300 QAR
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
