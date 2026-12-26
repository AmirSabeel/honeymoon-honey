'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Truck,
  Tag,
  Check,
  Copy,
  Banknote,
  CreditCard,
  Landmark,
  ExternalLink,
} from 'lucide-react'
import {
  STORE_CONFIG,
  DOHA_DELIVERY_AREAS,
  PAYMENT_METHODS,
  formatPrice,
  type PaymentMethodId,
} from '@/lib/products'
import { useCart } from './cart-context'
import { toast } from '@/hooks/use-toast'

const paymentIcons: Record<PaymentMethodId, typeof Banknote> = {
  cod: Banknote,
  'card-pos': CreditCard,
  fawran: Landmark,
}

export function CartDrawer() {
  const {
    items,
    isOpen,
    drawerStep,
    currency,
    promoCode,
    discountRate,
    subtotalQAR,
    discountQAR,
    deliveryFeeQAR,
    totalQAR,
    freeDeliveryRemainingQAR,
    setDrawerStep,
    applyPromoCode,
    clearPromoCode,
    closeCart,
    updateQuantity,
    removeItem,
    openProductModal,
    clearCart,
  } = useCart()

  const [promoInput, setPromoInput] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [deliveryArea, setDeliveryArea] = useState(DOHA_DELIVERY_AREAS[0])
  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('cod')
  const [notes, setNotes] = useState('')
  const [orderSentUrl, setOrderSentUrl] = useState<string | null>(null)
  const [orderSummaryText, setOrderSummaryText] = useState('')
  const [copied, setCopied] = useState(false)

  const progressPercent = Math.min(
    100,
    Math.round(
      ((subtotalQAR - discountQAR) / STORE_CONFIG.freeDeliveryThresholdQAR) * 100
    )
  )

  const selectedPayment = useMemo(
    () => PAYMENT_METHODS.find((m) => m.id === paymentMethod) ?? PAYMENT_METHODS[0],
    [paymentMethod]
  )

  const buildOrderMessage = () => {
    const lines: string[] = [
      `Hello *${STORE_CONFIG.brandName} (${STORE_CONFIG.arabicBrandName})*!`,
      `I would like to place the following honey order:`,
      '',
      '*ORDER ITEMS:*',
    ]

    items.forEach((item, idx) => {
      const lineQAR = item.variant.priceQAR * item.quantity
      lines.push(
        `${idx + 1}. ${item.product.name} (${item.variant.label}) × ${item.quantity} — ${formatPrice(lineQAR, 'QAR')}`
      )
    })

    lines.push('')
    lines.push(`Subtotal: ${formatPrice(subtotalQAR, 'QAR')}`)
    if (discountQAR > 0 && promoCode) {
      lines.push(`Promo (${promoCode} -${Math.round(discountRate * 100)}%): -${formatPrice(discountQAR, 'QAR')}`)
    }
    lines.push(
      `Delivery (${deliveryArea}): ${deliveryFeeQAR === 0 ? 'FREE' : formatPrice(deliveryFeeQAR, 'QAR')}`
    )
    lines.push(`*TOTAL: ${formatPrice(totalQAR, 'QAR')}*${currency === 'USD' ? ` (~${formatPrice(totalQAR, 'USD')})` : ''}`)
    lines.push('')
    lines.push('*DELIVERY & PAYMENT:*')
    lines.push(`Name: ${customerName.trim()}`)
    lines.push(`Phone: ${customerPhone.trim()}`)
    lines.push(`Area: ${deliveryArea}`)
    lines.push(`Address: ${address.trim()}`)
    lines.push(`Payment: ${selectedPayment.label} (${selectedPayment.arabicLabel})`)
    if (notes.trim()) {
      lines.push(`Note / Gift Message: ${notes.trim()}`)
    }
    return lines.join('\n')
  }

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (applyPromoCode(promoInput)) {
      setPromoInput('')
    }
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    const message = buildOrderMessage()
    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
    setOrderSummaryText(message)
    setOrderSentUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
    toast({
      title: 'WhatsApp order ready!',
      description: 'Complete sending the pre-filled message in WhatsApp to confirm.',
    })
  }

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderSummaryText)
      setCopied(true)
      toast({ title: 'Order details copied!' })
      setTimeout(() => setCopied(false), 2200)
    } catch {
      toast({ title: 'Could not copy automatically — please use Open WhatsApp.' })
    }
  }

  const handleResetAfterOrder = () => {
    clearCart()
    setOrderSentUrl(null)
    setOrderSummaryText('')
    setCustomerName('')
    setCustomerPhone('')
    setAddress('')
    setNotes('')
    closeCart()
  }

  const handleClose = () => {
    if (orderSentUrl) {
      setOrderSentUrl(null)
    }
    closeCart()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[85]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-obsidian/65 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="absolute top-0 right-0 bottom-0 w-full max-w-md bg-cream-light text-espresso shadow-2xl flex flex-col border-l border-cream-dark"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-cream-dark bg-white">
              <div className="flex items-center gap-3">
                {drawerStep === 'checkout' && !orderSentUrl ? (
                  <button
                    onClick={() => setDrawerStep('bag')}
                    aria-label="Back to bag"
                    className="w-9 h-9 rounded-full bg-cream-dark/70 hover:bg-honey-gold/40 flex items-center justify-center transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-honey-gold/20 text-honey-deep flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                )}
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold leading-none">
                    {orderSentUrl
                      ? 'Order Sent to WhatsApp'
                      : drawerStep === 'checkout'
                        ? 'Delivery & Payment'
                        : 'Your Honey Bag'}
                  </h3>
                  <span className="font-arabic text-xs text-honey-deep/80">
                    {orderSentUrl
                      ? 'تم تجهيز طلبك'
                      : drawerStep === 'checkout'
                        ? 'التوصيل والدفع · الدوحة'
                        : 'سلة التسوق · شهر العسل'}
                  </span>
                </div>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close bag"
                className="w-9 h-9 rounded-full bg-cream-dark/70 hover:bg-honey-gold/30 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Step progress strip when bag has items */}
            {items.length > 0 && !orderSentUrl && (
              <div className="grid grid-cols-2 text-xs font-semibold border-b border-cream-dark bg-cream-light">
                <button
                  onClick={() => setDrawerStep('bag')}
                  className={`py-2.5 text-center border-b-2 transition-colors ${
                    drawerStep === 'bag'
                      ? 'border-honey-amber text-espresso bg-white/70'
                      : 'border-transparent text-honey-deep/60 hover:text-espresso'
                  }`}
                >
                  1. Bag ({items.reduce((s, i) => s + i.quantity, 0)})
                </button>
                <button
                  onClick={() => setDrawerStep('checkout')}
                  className={`py-2.5 text-center border-b-2 transition-colors ${
                    drawerStep === 'checkout'
                      ? 'border-honey-amber text-espresso bg-white/70'
                      : 'border-transparent text-honey-deep/60 hover:text-espresso'
                  }`}
                >
                  2. Delivery &amp; Pay
                </button>
              </div>
            )}

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
              {orderSentUrl ? (
                /* Confirmation view after launching WhatsApp */
                <div className="py-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[#25D366]/15 text-[#1FB858] flex items-center justify-center mb-4">
                    <Check className="w-8 h-8" strokeWidth={2.8} />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-espresso mb-2">
                    Almost done!
                  </h4>
                  <p className="text-sm text-espresso/75 max-w-xs mb-6 leading-relaxed">
                    Your order summary is ready for{' '}
                    <strong>{STORE_CONFIG.phoneDisplay}</strong>. Tap send inside
                    WhatsApp to confirm delivery to <strong>{deliveryArea}</strong>.
                  </p>

                  <a
                    href={orderSentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#25D366] text-white font-bold text-sm hover:bg-[#1FB858] transition-colors shadow-lg mb-3"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Open WhatsApp Again
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={handleCopySummary}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border-2 border-cream-dark bg-white text-espresso font-semibold text-sm hover:border-honey-amber transition-colors mb-5"
                  >
                    {copied ? <Check className="w-4 h-4 text-leaf" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied Order Details' : 'Copy Order Details'}
                  </button>

                  <pre className="w-full text-left text-[11px] leading-relaxed bg-white border border-cream-dark rounded-2xl p-4 whitespace-pre-wrap text-espresso/80 font-sans mb-6 max-h-48 overflow-y-auto">
                    {orderSummaryText}
                  </pre>

                  <button
                    onClick={handleResetAfterOrder}
                    className="text-xs font-semibold text-honey-deep hover:text-crimson underline"
                  >
                    Clear bag &amp; finish shopping
                  </button>
                </div>
              ) : items.length === 0 ? (
                /* Empty bag */
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-20 h-20 rounded-full bg-cream-dark/60 flex items-center justify-center mb-5">
                    <ShoppingBag className="w-9 h-9 text-honey-amber/60" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-espresso mb-2">
                    Your bag is empty
                  </h4>
                  <p className="text-sm text-honey-deep/75 max-w-xs mb-6">
                    Choose your jar size (250g, 500g, 850g, or 1kg) and checkout effortlessly via WhatsApp.
                  </p>
                  <a
                    href="#collection"
                    onClick={handleClose}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-obsidian text-cream text-sm font-semibold hover:bg-honey-gold hover:text-obsidian transition-colors"
                  >
                    Browse Honey Collection
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ) : drawerStep === 'bag' ? (
                /* === Step 1: Bag Items === */
                <div>
                  {/* Free delivery progress bar */}
                  <div className="p-3.5 rounded-2xl bg-white border border-cream-dark/80 mb-5">
                    <div className="flex items-center gap-2 text-xs mb-2">
                      <Truck className="w-4 h-4 text-leaf shrink-0" />
                      {freeDeliveryRemainingQAR <= 0 ? (
                        <span className="font-semibold text-leaf-dark">
                          Unlocked! Free delivery in Doha 🎉
                        </span>
                      ) : (
                        <span className="text-espresso/80">
                          Add{' '}
                          <strong className="text-espresso">
                            {formatPrice(freeDeliveryRemainingQAR, currency)}
                          </strong>{' '}
                          more for free Doha delivery
                        </span>
                      )}
                    </div>
                    <div className="h-2 w-full rounded-full bg-cream-dark/70 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercent}%` }}
                        transition={{ duration: 0.4 }}
                        className={`h-full rounded-full ${
                          freeDeliveryRemainingQAR <= 0
                            ? 'bg-leaf'
                            : 'bg-gradient-to-r from-honey-gold to-honey-amber'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Items List */}
                  <ul className="space-y-3.5">
                    {items.map(({ key, product, variant, quantity }) => (
                      <li
                        key={key}
                        className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-cream-dark/80 shadow-sm"
                      >
                        <button
                          onClick={() => {
                            closeCart()
                            openProductModal(product, variant.id)
                          }}
                          className={`w-20 h-20 rounded-xl overflow-hidden shrink-0 ${
                            product.imageFit === 'contain' ? 'bg-white p-1.5 border border-cream-dark/40' : 'bg-obsidian'
                          }`}
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className={`w-full h-full ${
                              product.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                            }`}
                          />
                        </button>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <button
                                onClick={() => {
                                  closeCart()
                                  openProductModal(product, variant.id)
                                }}
                                className="font-display font-bold text-sm text-espresso leading-snug line-clamp-1 hover:text-honey-amber text-left"
                              >
                                {product.name}
                              </button>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="inline-block px-2 py-0.5 rounded-full bg-honey-gold/20 text-honey-deep text-[10px] font-bold">
                                  {variant.label}
                                </span>
                                <span className="text-[11px] text-honey-deep/65 truncate">
                                  {formatPrice(variant.priceQAR, currency)} each
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => removeItem(key)}
                              aria-label={`Remove ${product.name} ${variant.label}`}
                              className="text-honey-deep/45 hover:text-crimson transition-colors p-1 shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-cream-dark bg-cream-light">
                              <button
                                onClick={() => updateQuantity(key, quantity - 1)}
                                aria-label="Decrease quantity"
                                className="w-7 h-7 flex items-center justify-center hover:text-honey-amber transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold">{quantity}</span>
                              <button
                                onClick={() => updateQuantity(key, quantity + 1)}
                                aria-label="Increase quantity"
                                className="w-7 h-7 flex items-center justify-center hover:text-honey-amber transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="font-display font-bold text-base text-espresso">
                              {formatPrice(variant.priceQAR * quantity, currency)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Promo Code */}
                  <div className="mt-5 p-3.5 rounded-2xl bg-white border border-cream-dark/80">
                    {promoCode ? (
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-bold text-leaf-dark">
                          <Tag className="w-3.5 h-3.5" />
                          {promoCode} (-{Math.round(discountRate * 100)}% off) applied
                        </span>
                        <button
                          onClick={clearPromoCode}
                          className="text-honey-deep/70 hover:text-crimson font-semibold"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handlePromoSubmit} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Promo code (e.g. HONEY10)"
                          className="flex-1 bg-cream-light px-3.5 py-2 rounded-full border border-cream-dark text-xs outline-none focus:border-honey-amber"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-full bg-obsidian text-cream text-xs font-semibold hover:bg-honey-amber hover:text-obsidian transition-colors"
                        >
                          Apply
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              ) : (
                /* === Step 2: Delivery & Payment Form === */
                <form id="whatsapp-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  {/* Customer Info */}
                  <div className="p-4 rounded-2xl bg-white border border-cream-dark/80 space-y-3">
                    <h4 className="font-display font-bold text-base text-espresso">
                      Contact &amp; Delivery
                    </h4>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-honey-deep mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-cream-light border border-cream-dark text-sm outline-none focus:border-honey-amber"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-honey-deep mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+974 5XXX XXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-cream-light border border-cream-dark text-sm outline-none focus:border-honey-amber"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-honey-deep mb-1">
                        Delivery Area (Qatar) *
                      </label>
                      <select
                        value={deliveryArea}
                        onChange={(e) => setDeliveryArea(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-cream-light border border-cream-dark text-sm outline-none focus:border-honey-amber"
                      >
                        {DOHA_DELIVERY_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-honey-deep mb-1">
                        Street / Zone / Building or Villa *
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Zone, Street, Building / Villa No."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-cream-light border border-cream-dark text-sm outline-none focus:border-honey-amber"
                      />
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="p-4 rounded-2xl bg-white border border-cream-dark/80 space-y-2.5">
                    <h4 className="font-display font-bold text-base text-espresso mb-1">
                      Payment Method · طريقة الدفع
                    </h4>
                    {PAYMENT_METHODS.map((method) => {
                      const Icon = paymentIcons[method.id]
                      const active = paymentMethod === method.id
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          className={`w-full flex items-start gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                            active
                              ? 'border-honey-gold bg-honey-gold/12'
                              : 'border-cream-dark bg-cream-light/50 hover:border-honey-amber/50'
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                              active ? 'bg-obsidian text-honey-gold' : 'bg-white text-honey-deep'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-sm text-espresso">
                                {method.label}
                              </span>
                              <span className="font-arabic text-[11px] font-semibold text-honey-amber">
                                {method.arabicLabel}
                              </span>
                            </div>
                            <p className="text-[11px] text-espresso/65 mt-0.5">
                              {method.description}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {/* Gift / Delivery Note */}
                  <div className="p-4 rounded-2xl bg-white border border-cream-dark/80">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-honey-deep mb-1">
                      Order / Gift Note (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred delivery time, gift ribbon, or message..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-cream-light border border-cream-dark text-sm outline-none focus:border-honey-amber resize-none"
                    />
                  </div>
                </form>
              )}
            </div>

            {/* Sticky Footer Summary */}
            {items.length > 0 && !orderSentUrl && (
              <div className="px-5 sm:px-6 py-4 border-t border-cream-dark bg-white shadow-[0_-8px_24px_-12px_rgba(27,22,15,0.12)]">
                <div className="space-y-1 text-xs mb-3">
                  <div className="flex items-center justify-between text-espresso/75">
                    <span>Subtotal</span>
                    <span className="font-semibold">{formatPrice(subtotalQAR, currency)}</span>
                  </div>
                  {discountQAR > 0 && (
                    <div className="flex items-center justify-between text-leaf-dark font-semibold">
                      <span>Discount ({promoCode})</span>
                      <span>-{formatPrice(discountQAR, currency)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-espresso/75">
                    <span>Delivery ({drawerStep === 'checkout' ? deliveryArea : 'Doha'})</span>
                    <span className={deliveryFeeQAR === 0 ? 'text-leaf-dark font-bold' : 'font-semibold'}>
                      {deliveryFeeQAR === 0 ? 'FREE' : formatPrice(deliveryFeeQAR, currency)}
                    </span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between pt-2 border-t border-cream-dark/60 mb-4">
                  <span className="font-semibold text-sm text-espresso">Total</span>
                  <div className="text-right">
                    <span className="font-display text-2xl font-black text-espresso leading-none">
                      {formatPrice(totalQAR, currency)}
                    </span>
                    {currency === 'USD' && (
                      <span className="block text-[10px] text-honey-deep/65 mt-0.5">
                        Charged as {formatPrice(totalQAR, 'QAR')}
                      </span>
                    )}
                  </div>
                </div>

                {drawerStep === 'bag' ? (
                  <button
                    onClick={() => setDrawerStep('checkout')}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-obsidian text-cream font-bold text-sm hover:bg-honey-gold hover:text-obsidian transition-colors shadow-lg"
                  >
                    Proceed to Delivery &amp; Payment
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="whatsapp-checkout-form"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#25D366] text-white font-bold text-sm hover:bg-[#1FB858] transition-colors shadow-lg shadow-[#25D366]/25"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Order on WhatsApp
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <p className="mt-2.5 text-center text-[10px] text-honey-deep/65">
                  Instant confirmation via WhatsApp · {STORE_CONFIG.phoneDisplay}
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
