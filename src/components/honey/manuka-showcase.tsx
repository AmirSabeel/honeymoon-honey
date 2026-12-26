'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, ShieldCheck, Star, Sparkles, ArrowRight } from 'lucide-react'
import { HONEY_PRODUCTS, formatPrice, type HoneyProduct } from '@/lib/products'
import { useCart } from './cart-context'

function ManukaCard({ product, idx }: { product: HoneyProduct; idx: number }) {
  const { addItem, openProductModal, currency } = useCart()
  const [selectedVariantId, setSelectedVariantId] = useState(product.defaultVariantId)

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0]

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: idx * 0.14 }}
      whileHover={{ y: -6 }}
      className="group relative rounded-[2rem] overflow-hidden bg-espresso/90 border border-honey-gold/25 shadow-2xl flex flex-col"
    >
      {/* Crimson & gold accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-honey-gold via-crimson to-honey-gold" />

      {/* Image stage */}
      <div
        onClick={() => openProductModal(product, activeVariant.id)}
        className="relative aspect-[4/3] overflow-hidden bg-obsidian cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent" />

        {/* UMF badge */}
        <div className="absolute top-5 left-5 px-4 py-2 rounded-2xl bg-obsidian/90 backdrop-blur-md border border-honey-gold/60 text-center shadow-xl">
          <div className="text-[10px] uppercase tracking-[0.2em] text-honey-gold font-bold">
            UMF™
          </div>
          <div className="font-display text-2xl font-black text-cream leading-none">
            {product.umf}
          </div>
        </div>

        {/* Rating */}
        <div className="absolute top-5 right-5 flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-dark text-cream text-xs font-semibold">
          <Star className="w-3.5 h-3.5 fill-honey-gold text-honey-gold" />
          {product.rating.toFixed(1)}
        </div>

        {/* Weight pill */}
        <div className="absolute bottom-4 left-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-crimson text-white text-xs font-bold shadow">
          <span>{activeVariant.label}</span>
          <span>·</span>
          <span>New Zealand</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-7 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <h3
              onClick={() => openProductModal(product, activeVariant.id)}
              className="font-display text-2xl md:text-3xl font-bold text-cream leading-tight cursor-pointer hover:text-honey-gold transition-colors"
            >
              {product.name}
            </h3>
            <p className="font-arabic text-sm font-semibold text-honey-gold mt-1">
              {product.arabicName}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-[10px] uppercase tracking-wider text-cream/50 block">
              {activeVariant.label}
            </span>
            <span className="font-display text-2xl sm:text-3xl font-bold text-honey-gold leading-none">
              {formatPrice(activeVariant.priceQAR, currency)}
            </span>
          </div>
        </div>

        <p className="text-cream/70 text-sm leading-relaxed mt-2 mb-5">
          {product.fullDescription}
        </p>

        {/* Variant Selector */}
        <div className="grid grid-cols-2 gap-2.5 mb-5">
          {product.variants.map((variant) => {
            const active = variant.id === activeVariant.id
            return (
              <button
                key={variant.id}
                onClick={() => setSelectedVariantId(variant.id)}
                className={`relative rounded-xl border px-3 py-2.5 text-left transition-all ${
                  active
                    ? 'border-honey-gold bg-honey-gold/15 text-cream'
                    : 'border-cream/15 bg-obsidian/50 text-cream/70 hover:border-honey-gold/50'
                }`}
              >
                <div className="font-bold text-xs">{variant.label}</div>
                <div className="text-[11px] font-semibold text-honey-gold mt-0.5">
                  {formatPrice(variant.priceQAR, currency)}
                </div>
                {variant.badge && (
                  <span className="absolute -top-2 right-2 px-1.5 py-0.5 rounded bg-crimson text-white text-[9px] font-bold uppercase">
                    {variant.badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Potency meter */}
        <div className="p-4 rounded-2xl bg-obsidian/70 border border-honey-gold/15 mb-6">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-cream/70 font-medium inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-honey-gold" />
              Natural Potency (MGO {product.mgo} eq.)
            </span>
            <span className="font-bold text-honey-gold">UMF {product.umf}</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-cream/10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${product.potencyPercent ?? 80}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-honey-gold via-honey-amber to-crimson"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            onClick={() => addItem(product, activeVariant, 1, { openStep: 'bag' })}
            className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full border border-honey-gold/60 text-honey-gold text-sm font-semibold hover:bg-honey-gold/15 transition-colors group/btn"
          >
            <Plus className="w-4 h-4 group-hover/btn:rotate-90 transition-transform duration-300" />
            Add to Bag
          </button>
          <button
            onClick={() =>
              addItem(product, activeVariant, 1, {
                openStep: 'checkout',
                silent: true,
              })
            }
            className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-honey-gold text-obsidian text-sm font-bold hover:bg-honey-soft transition-colors shadow-lg shadow-honey-gold/15"
          >
            Buy Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export function ManukaShowcase() {
  const manukaProducts = HONEY_PRODUCTS.filter((p) => p.brand === 'KĀRE Mānuka')

  return (
    <section
      id="manuka"
      className="relative py-24 md:py-32 bg-obsidian text-cream hex-grid-dark overflow-hidden"
    >
      <div className="absolute top-1/4 -left-24 w-96 h-96 rounded-full bg-honey-gold/12 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 -right-24 w-96 h-96 rounded-full bg-crimson/18 blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-crimson/20 border border-crimson/40 text-cream text-xs font-semibold uppercase tracking-[0.22em] mb-5"
          >
            <Sparkles className="w-3.5 h-3.5 text-honey-gold" />
            KĀRE Mānuka Reserve · 100% Pure New Zealand
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-6xl font-bold leading-tight"
          >
            Certified <span className="italic gradient-text-honey">UMF™</span> potency
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-5 text-cream/70 text-base md:text-lg leading-relaxed"
          >
            Two extraordinary New Zealand Mānuka grades — compare UMF 20+ and ultra-rare
            UMF 25+ reserve jars or save with our twin duos.
          </motion.p>
        </div>

        {/* Reserve cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {manukaProducts.map((product, idx) => (
            <ManukaCard key={product.id} product={product} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
