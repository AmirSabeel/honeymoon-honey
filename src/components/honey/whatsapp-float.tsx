'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { STORE_CONFIG } from '@/lib/products'

export function WhatsAppFloat() {
  const greeting = encodeURIComponent(
    `Hello ${STORE_CONFIG.brandName} (${STORE_CONFIG.arabicBrandName})! I would like to inquire about your pure honey collection.`
  )
  const href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${greeting}`

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08, y: -3 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 right-5 z-[65] group flex items-center gap-2.5 pl-4 pr-4 py-3.5 rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_rgba(37,211,102,0.45)] hover:bg-[#1FB858] transition-colors"
    >
      {/* Subtle pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none" />
      <MessageCircle className="w-6 h-6 relative z-10 fill-white/15" strokeWidth={2.2} />
      <span className="hidden sm:inline relative z-10 text-sm font-bold tracking-tight whitespace-nowrap">
        Order on WhatsApp
      </span>
    </motion.a>
  )
}
