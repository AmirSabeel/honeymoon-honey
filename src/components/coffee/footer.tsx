'use client'

import { motion } from 'framer-motion'
import { Coffee, Instagram, Twitter, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react'

const columns = [
  {
    title: 'Products',
    links: ['Freshly Roasted Beans', 'Espresso Machines', 'Subscriptions', 'Gift Cards', 'Merch & Mugs'],
  },
  {
    title: 'Categories',
    links: ['Espresso Drinks', 'Pour Overs', 'Cold Brew', 'Milkshakes', 'Pastries'],
  },
  {
    title: 'Company',
    links: ['Our Story', 'Sustainability', 'Wholesale', 'Careers', 'Press Kit'],
  },
]

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export function Footer() {
  return (
    <footer className="relative bg-espresso text-cream pt-20 pb-8 overflow-hidden">
      {/* Top divider with coffee icon */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-tan/50 to-transparent" />

      <div className="container mx-auto px-4 md:px-8">
        {/* Top: Brand + columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-16">
          {/* Brand block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <a href="#home" className="flex items-center gap-2 mb-5">
              <motion.div
                whileHover={{ rotate: -15 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Coffee className="w-7 h-7 text-tan" strokeWidth={2.2} />
              </motion.div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-xl">Brew &amp; Bean</span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-cream/60">
                  Coffee Co.
                </span>
              </div>
            </a>
            <p className="text-cream/70 text-sm leading-relaxed mb-6 max-w-sm">
              A cozy little coffee haven roasting small-batch beans since 2014.
              Pull up a chair — your perfect cup is already brewing.
            </p>

            {/* Contact */}
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-tan shrink-0" />
                42 Maple Lane, Old Town District, Portland
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-tan shrink-0" />
                +1 (503) 555-0142
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-tan shrink-0" />
                hello@brewandbean.co
              </li>
            </ul>
          </motion.div>

          {/* Link columns */}
          {columns.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <h4 className="font-display text-lg font-semibold mb-4 text-cream">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-cream/70 hover:text-tan transition-colors relative inline-block group"
                    >
                      {link}
                      <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-tan transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Middle: Follow us + hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 py-8 border-t border-cream/10"
        >
          <div>
            <h4 className="font-display text-lg font-semibold mb-3">Follow our journey</h4>
            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/80 hover:bg-tan hover:text-espresso hover:border-tan transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          <div className="text-sm text-cream/70">
            <div className="font-display text-base font-semibold text-cream mb-1">Opening hours</div>
            Mon — Fri · 7:00 AM — 10:00 PM
            <br />
            Sat — Sun · 8:00 AM — 11:00 PM
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-cream/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-cream/50">
          <div>© 2026 Brew &amp; Bean Coffee Co. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-tan transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-tan transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-tan transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
