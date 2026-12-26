'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Eye, Star, MapPin } from 'lucide-react'
import {
  HONEY_PRODUCTS,
  formatPrice,
  type HoneyProduct,
  type ProductBrand,
} from '@/lib/products'
import { useCart } from './cart-context'

type FilterOption = 'All' | ProductBrand

const filters: FilterOption[] = ['All', 'Honeymoon', 'KĀRE Mānuka']

function ProductCard({
  product,
  spanClass,
}: {
  product: HoneyProduct
  spanClass: string
}) {
  const { addItem, openProductModal, currency } = useCart()
  const [selectedVariantId, setSelectedVariantId] = useState(product.defaultVariantId)

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0]

  const badgeStyles =
    product.badgeColor === 'crimson'
      ? 'bg-crimson text-white'
      : product.badgeColor === 'green'
        ? 'bg-leaf text-white'
        : 'bg-obsidian text-honey-gold'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className={`group relative flex flex-col bg-white rounded-3xl overflow-hidden border border-cream-dark/80 honey-shadow honey-shadow-hover ${spanClass}`}
    >
      {/* Image stage — clickable to open full product modal */}
      <div
        onClick={() => openProductModal(product, activeVariant.id)}
        className={`relative aspect-[4/3] overflow-hidden cursor-pointer ${
          product.imageFit === 'contain' ? 'bg-white p-5' : 'bg-obsidian'
        }`}
      >
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
            product.imageFit === 'contain' ? 'object-contain' : 'object-cover'
          }`}
        />

        {product.imageFit === 'cover' && (
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-obsidian/15 pointer-events-none" />
        )}

        <div className="absolute top-3.5 left-3.5">
          <span
            className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${badgeStyles}`}
          >
            {product.tag}
          </span>
        </div>

        <div className="absolute top-3.5 right-3.5 flex items-center gap-1 px-2.5 py-1 rounded-full bg-cream-light/95 text-espresso text-xs font-semibold shadow-sm border border-cream-dark/60">
          <Star className="w-3 h-3 fill-honey-gold text-honey-gold" />
          {product.rating.toFixed(1)}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation()
            openProductModal(product, activeVariant.id)
          }}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-3.5 right-3.5 w-10 h-10 rounded-full bg-obsidian/90 text-cream flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-honey-gold hover:text-obsidian shadow-lg"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 border-t border-cream-dark/50 bg-white">
        <div className="flex items-center justify-between gap-2 text-[11px] text-honey-deep/75 font-medium mb-1.5">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 text-honey-amber shrink-0" />
            {product.origin}
          </span>
          <span className="shrink-0 font-semibold text-espresso bg-cream px-2 py-0.5 rounded-full">
            {activeVariant.label}
          </span>
        </div>

        <h3
          onClick={() => openProductModal(product, activeVariant.id)}
          className="font-display text-xl font-bold text-espresso leading-snug group-hover:text-honey-amber transition-colors cursor-pointer"
        >
          {product.name}
        </h3>
        <p className="font-arabic text-sm font-semibold text-honey-amber/90 mt-0.5 mb-2">
          {product.arabicName}
        </p>

        <p className="text-xs text-espresso/70 leading-relaxed mb-4 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Inline Size Variant Pills (250g, 500g, 850g, 1kg) */}
        <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
          {product.variants.map((variant) => {
            const active = variant.id === activeVariant.id
            return (
              <button
                key={variant.id}
                onClick={() => setSelectedVariantId(variant.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all ${
                  active
                    ? 'bg-obsidian text-honey-gold border-obsidian shadow-sm'
                    : 'bg-cream-light text-espresso/80 border-cream-dark hover:border-honey-amber'
                }`}
              >
                {variant.label}
              </button>
            )
          })}
        </div>

        {/* Price + Action Row */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-cream-dark/60">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-honey-deep/60 block">
              {activeVariant.label}
            </span>
            <span className="font-display text-2xl font-black text-espresso leading-none">
              {formatPrice(activeVariant.priceQAR, currency)}
            </span>
          </div>

          <button
            onClick={() => addItem(product, activeVariant, 1, { openStep: 'bag' })}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-obsidian text-cream text-xs font-semibold hover:bg-honey-gold hover:text-obsidian transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            Add to Bag
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export function Collection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All')

  const filtered =
    activeFilter === 'All'
      ? HONEY_PRODUCTS
      : HONEY_PRODUCTS.filter((p) => p.brand === activeFilter)

  return (
    <section
      id="collection"
      className="relative py-24 md:py-32 bg-cream honeycomb-pattern overflow-hidden"
    >
      <motion.div
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-honey-gold/18 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 9, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-leaf/10 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.14, 1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 11, repeat: Infinity, delay: 1 }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="inline-block px-4 py-1.5 rounded-full bg-honey-gold/20 text-honey-deep text-xs font-semibold uppercase tracking-[0.22em] mb-4"
            >
              Our Collection · تشكيلتنا
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl md:text-6xl font-bold text-espresso leading-tight"
            >
              Pick your <span className="italic text-honey-amber">perfect jar</span>
            </motion.h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-white/80 border border-cream-dark shadow-sm self-start lg:self-auto">
            {filters.map((filter) => {
              const active = activeFilter === filter
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                    active ? 'text-obsidian' : 'text-honey-deep/75 hover:text-espresso'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="collectionFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-honey-gold shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Product Grid: balanced 3+2 editorial layout on All, even cols when filtered */}
        <motion.div
          layout
          className={`grid gap-6 ${
            activeFilter === 'All'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
              : activeFilter === 'Honeymoon'
                ? 'grid-cols-1 md:grid-cols-3'
                : 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => {
              const spanClass =
                activeFilter === 'All'
                  ? product.brand === 'Honeymoon'
                    ? 'lg:col-span-2'
                    : 'lg:col-span-3'
                  : ''
              return (
                <ProductCard key={product.id} product={product} spanClass={spanClass} />
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
