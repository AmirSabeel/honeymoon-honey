'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { Coffee, Search, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#categories' },
  { label: 'Story', href: '#story' },
  { label: 'Shakes', href: '#shakes' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 40)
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
            ? 'py-3 bg-cream/85 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(111,78,55,0.25)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 group"
          >
            <motion.div
              whileHover={{ rotate: -15 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-tan/40 rounded-full blur-md group-hover:bg-tan/60 transition" />
              <Coffee className="w-7 h-7 text-coffee relative z-10" strokeWidth={2.2} />
            </motion.div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-lg text-espresso tracking-tight">
                Brew &amp; Bean
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-coffee/70 font-medium">
                Coffee Co.
              </span>
            </div>
          </motion.a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.06 }}
              >
                <a
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium text-espresso/80 hover:text-espresso transition-colors group"
                >
                  {link.label}
                  <span className="absolute left-1/2 -translate-x-1/2 bottom-1 w-0 h-[2px] bg-coffee transition-all duration-300 group-hover:w-3/4" />
                </a>
              </motion.li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-tan/20 text-espresso transition"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </motion.button>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-espresso text-cream text-sm font-semibold hover:bg-coffee transition-colors shadow-md"
            >
              Order Now
            </motion.a>

            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-tan/20 text-espresso transition"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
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
            className="fixed inset-0 z-[60] md:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-espresso/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-[78%] max-w-sm bg-cream p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-2">
                  <Coffee className="w-6 h-6 text-coffee" />
                  <span className="font-display font-bold text-lg text-espresso">Brew &amp; Bean</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-tan/20 text-espresso"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 px-4 rounded-xl text-lg font-medium text-espresso hover:bg-tan/15 transition"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 inline-flex items-center justify-center px-5 py-3.5 rounded-full bg-espresso text-cream font-semibold shadow-lg"
              >
                Order Now
              </motion.a>

              <div className="mt-auto pt-8 text-xs text-coffee/60">
                Open daily · 7:00 AM — 10:00 PM
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
