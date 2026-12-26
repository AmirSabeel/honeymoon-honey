'use client'

import { motion } from 'framer-motion'
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Mail, ShieldAlert } from 'lucide-react'
import { STORE_CONFIG } from '@/lib/products'

const columns = [
  {
    title: 'Collection',
    links: [
      { label: 'Royal Sidr Honey (250g–1kg)', href: '#sidr' },
      { label: 'Pure Wild Flower (250g–1kg)', href: '#collection' },
      { label: 'Natural Raw Honey (250g–1kg)', href: '#collection' },
      { label: 'KĀRE Mānuka UMF 20+', href: '#manuka' },
      { label: 'KĀRE Mānuka UMF 25+', href: '#manuka' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Our Story', href: '#story' },
      { label: 'Mānuka Reserve', href: '#manuka' },
      { label: 'Honey Journal', href: '#journal' },
      { label: 'Join Honey Club', href: '#contact' },
    ],
  },
]

export function Footer() {
  const waHref = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${STORE_CONFIG.brandName} (${STORE_CONFIG.arabicBrandName})!`
  )}`

  const socials = [
    { icon: Instagram, href: '#contact', label: 'Instagram' },
    { icon: Facebook, href: '#contact', label: 'Facebook' },
    { icon: MessageCircle, href: waHref, label: 'WhatsApp', external: true },
  ]

  return (
    <footer className="relative bg-obsidian text-cream pt-20 pb-8 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-honey-gold/50 to-transparent" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-14">
          {/* Brand block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <a href="#home" className="inline-flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-white p-1.5 shadow-lg overflow-hidden shrink-0">
                <img
                  src="/images/honeymoon-logo.jpg"
                  alt="Honeymoon شهر العسل logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-none">
                <span className="font-display font-bold text-2xl text-cream block">
                  {STORE_CONFIG.brandName}
                </span>
                <span className="font-arabic text-sm font-bold text-honey-gold">
                  {STORE_CONFIG.arabicBrandName}
                </span>
              </div>
            </a>

            <p className="text-cream/70 text-sm leading-relaxed mb-6 max-w-sm">
              Purveyors of Royal Sidr Honey, Turkish Pure Wild Flower Honey, creamy
              natural raw honey, and certified 100% Pure New Zealand KĀRE Mānuka Reserve.
            </p>

            <ul className="space-y-2.5 text-sm text-cream/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-honey-gold shrink-0" />
                {STORE_CONFIG.location} · Fast Doha Delivery
              </li>
              <li>
                <a
                  href={`tel:+${STORE_CONFIG.whatsappNumber}`}
                  className="flex items-center gap-3 hover:text-honey-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-honey-gold shrink-0" />
                  {STORE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STORE_CONFIG.email}`}
                  className="flex items-center gap-3 hover:text-honey-gold transition-colors"
                >
                  <Mail className="w-4 h-4 text-honey-gold shrink-0" />
                  {STORE_CONFIG.email}
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Navigation columns */}
          {columns.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 + i * 0.08 }}
            >
              <h4 className="font-display text-lg font-semibold mb-4 text-cream">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-cream/70 hover:text-honey-gold transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Storage & purity notice */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.24 }}
          >
            <h4 className="font-display text-lg font-semibold mb-4 text-cream">
              Care &amp; Storage
            </h4>
            <div className="p-4 rounded-2xl bg-cream/5 border border-honey-gold/20 text-xs text-cream/75 leading-relaxed space-y-2">
              <div className="flex items-center gap-2 text-honey-gold font-semibold">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                Important Label Note
              </div>
              <p>
                Store at room temperature away from direct sunlight. Natural honey may
                crystallize over time — a sign of pure, unheated quality.
              </p>
              <p className="text-cream/60">
                Not suitable for children under 1 year old.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Socials row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 py-7 border-t border-cream/10">
          <div>
            <h4 className="font-display text-base font-semibold mb-3">Follow &amp; Order</h4>
            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.92 }}
                    className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/80 hover:bg-honey-gold hover:text-obsidian hover:border-honey-gold transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          <div className="text-sm text-cream/70">
            <div className="font-display text-base font-semibold text-cream mb-1">
              Payment Methods Accepted
            </div>
            Cash on Delivery &nbsp;·&nbsp; Card (POS) &nbsp;·&nbsp; Fawran Transfer
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-cream/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-cream/50">
          <div>
            © 2026 {STORE_CONFIG.brandName} (
            <span className="font-arabic">{STORE_CONFIG.arabicBrandName}</span>). All rights
            reserved.
          </div>
          <div className="flex items-center gap-5">
            <a href="#story" className="hover:text-honey-gold transition-colors">
              Purity Promise
            </a>
            <a href="#journal" className="hover:text-honey-gold transition-colors">
              UMF™ Guide
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-honey-gold transition-colors"
            >
              WhatsApp Orders
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
