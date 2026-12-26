'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Plus,
  Minus,
  Check,
  ShieldCheck,
  Star,
  MapPin,
  ShoppingBag,
  ArrowRight,
  Truck,
} from 'lucide-react'
import { STORE_CONFIG, formatPrice, type HoneyProduct } from '@/lib/products'
import { useCart } from './cart-context'

function ProductModalContent({
  product,
  initialVariantId,
  onClose,
}: {
  product: HoneyProduct
  initialVariantId: string
  onClose: () => void
}) {
  const { addItem, currency } = useCart()
  const [selectedVariantId, setSelectedVariantId] = useState(initialVariantId)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0]

  const lineTotalQAR = selectedVariant.priceQAR * quantity
  const qualifiesFreeDelivery = lineTotalQAR >= STORE_CONFIG.freeDeliveryThresholdQAR

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[2rem] bg-cream-light shadow-2xl border border-honey-gold/35"
    >
      <button
        onClick={onClose}
        aria-label="Close product details"
        className="sticky sm:absolute top-4 right-4 ml-auto mr-4 mt-4 sm:m-0 z-20 w-10 h-10 rounded-full bg-white/95 text-espresso hover:bg-honey-gold flex items-center justify-center shadow-md transition-colors"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Image stage */}
        <div
          className={`md:col-span-5 relative flex flex-col items-center justify-center ${
            product.imageFit === 'contain'
              ? 'bg-gradient-to-b from-white via-white to-cream-light/60 p-8 min-h-[260px] md:min-h-[480px]'
              : 'bg-obsidian min-h-[280px] md:min-h-[480px]'
          }`}
        >
          <motion.img
            key={selectedVariant.id}
            initial={{ opacity: 0.7, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            src={product.image}
            alt={product.name}
            className={`w-full h-full ${
              product.imageFit === 'contain'
                ? 'object-contain max-h-[340px] drop-shadow-[0_18px_28px_rgba(124,71,6,0.22)]'
                : 'object-cover'
            }`}
          />

          <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream-light/95 border border-cream-dark text-espresso text-[11px] font-semibold shadow-sm">
            <MapPin className="w-3 h-3 text-honey-amber" />
            {product.origin}
          </div>

          <div className="absolute bottom-4 left-4 flex items-center gap-1 px-3 py-1.5 rounded-full bg-obsidian/90 text-cream text-xs font-semibold shadow">
            <Star className="w-3.5 h-3.5 fill-honey-gold text-honey-gold" />
            {product.rating.toFixed(1)} · Pure Harvest
          </div>
        </div>

        {/* Detail & Variant Controls */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-honey-gold/20 text-honey-deep text-[11px] font-bold uppercase tracking-wider">
              {product.brand}
            </span>
            {product.umf && (
              <span className="px-3 py-1 rounded-full bg-crimson text-white text-[11px] font-bold uppercase tracking-wider">
                UMF™ {product.umf} · MGO {product.mgo}
              </span>
            )}
          </div>

          <h3 className="font-display text-3xl font-bold text-espresso leading-tight">
            {product.name}
          </h3>
          <p className="font-arabic text-lg font-bold text-honey-amber mt-0.5 mb-3">
            {product.arabicName}
          </p>

          <div className="flex items-baseline gap-3 mb-4">
            <span className="font-display text-3xl sm:text-4xl font-black text-espresso">
              {formatPrice(selectedVariant.priceQAR, currency)}
            </span>
            <span className="text-sm text-honey-deep/70 font-medium">
              / {selectedVariant.weightLabel}
            </span>
            {selectedVariant.badge && (
              <span className="px-2.5 py-0.5 rounded-full bg-leaf/15 text-leaf-dark text-[11px] font-bold">
                {selectedVariant.badge}
              </span>
            )}
          </div>

          <p className="text-sm text-espresso/75 leading-relaxed mb-5">
            {product.fullDescription}
          </p>

          <div className="mb-5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs uppercase tracking-wider text-honey-deep font-bold">
                Select Size · اختر الحجم
              </span>
              <span className="text-xs text-honey-deep/70">
                {selectedVariant.weightLabel}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {product.variants.map((variant) => {
                const active = variant.id === selectedVariant.id
                return (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`relative flex flex-col items-center justify-center rounded-2xl border-2 px-3 py-3 transition-all ${
                      active
                        ? 'border-honey-gold bg-obsidian text-cream shadow-lg scale-[1.02]'
                        : 'border-cream-dark bg-white text-espresso hover:border-honey-amber/60'
                    }`}
                  >
                    {variant.badge && (
                      <span
                        className={`absolute -top-2.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider whitespace-nowrap ${
                          active
                            ? 'bg-honey-gold text-obsidian'
                            : 'bg-honey-soft text-honey-deep'
                        }`}
                      >
                        {variant.badge}
                      </span>
                    )}
                    <span className="font-bold text-sm leading-tight">
                      {variant.label}
                    </span>
                    <span
                      className={`text-[11px] mt-0.5 font-semibold ${
                        active ? 'text-honey-gold' : 'text-honey-deep/75'
                      }`}
                    >
                      {formatPrice(variant.priceQAR, currency)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 rounded-2xl bg-white border border-cream-dark mb-5">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-wider font-bold text-honey-deep">
                Quantity
              </span>
              <div className="inline-flex items-center rounded-full border border-cream-dark bg-cream-light">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 flex items-center justify-center hover:text-honey-amber transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center font-bold text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                  aria-label="Increase quantity"
                  className="w-9 h-9 flex items-center justify-center hover:text-honey-amber transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider text-honey-deep/65 block">
                Total ({quantity} {quantity === 1 ? 'jar' : 'jars'})
              </span>
              <span className="font-display text-2xl font-bold text-espresso leading-none">
                {formatPrice(lineTotalQAR, currency)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs mb-5">
            <Truck className="w-4 h-4 text-leaf shrink-0" />
            {qualifiesFreeDelivery ? (
              <span className="text-leaf-dark font-semibold">
                This selection qualifies for free Doha delivery!
              </span>
            ) : (
              <span className="text-honey-deep/80">
                Free Doha delivery on orders over{' '}
                <strong>{formatPrice(STORE_CONFIG.freeDeliveryThresholdQAR, currency)}</strong>
                {' '}· Cash, Card (POS) &amp; Fawran accepted
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            <button
              onClick={() => {
                addItem(product, selectedVariant, quantity, { openStep: 'bag' })
                onClose()
              }}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full border-2 border-obsidian text-obsidian font-semibold text-sm hover:bg-obsidian hover:text-cream transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Bag
            </button>

            <button
              onClick={() => {
                addItem(product, selectedVariant, quantity, {
                  openStep: 'checkout',
                  silent: true,
                })
                onClose()
              }}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-honey-gold text-obsidian font-bold text-sm hover:bg-honey-soft transition-colors shadow-lg shadow-honey-gold/25"
            >
              Buy Now · Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <ul className="space-y-1.5 mb-4 pt-4 border-t border-cream-dark/70">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-xs text-espresso/80">
                <Check className="w-3.5 h-3.5 text-leaf shrink-0 mt-0.5" strokeWidth={2.5} />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-start gap-2 p-3 rounded-xl bg-cream-dark/50 text-[11px] text-honey-deep">
            <ShieldCheck className="w-4 h-4 text-honey-amber shrink-0 mt-0.5" />
            <span>{product.careNote}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProductModal() {
  const { activeModal, closeProductModal } = useCart()

  return (
    <AnimatePresence>
      {activeModal && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProductModal}
            className="absolute inset-0 bg-obsidian/72 backdrop-blur-sm"
          />
          <ProductModalContent
            key={`${activeModal.product.id}-${activeModal.variantId}`}
            product={activeModal.product}
            initialVariantId={activeModal.variantId}
            onClose={closeProductModal}
          />
        </div>
      )}
    </AnimatePresence>
  )
}
