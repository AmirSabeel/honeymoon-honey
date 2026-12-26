'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react'
import {
  HONEY_PRODUCTS,
  STORE_CONFIG,
  getDefaultVariant,
  type CurrencyCode,
  type HoneyProduct,
  type ProductVariant,
} from '@/lib/products'
import { toast } from '@/hooks/use-toast'

const CART_STORAGE_KEY = 'honeymoon_cart_v2'
const CURRENCY_STORAGE_KEY = 'honeymoon_currency_v1'

export interface CartItem {
  key: string // `${productId}::${variantId}`
  product: HoneyProduct
  variant: ProductVariant
  quantity: number
}

interface PersistedCartEntry {
  productId: string
  variantId: string
  quantity: number
}

export type DrawerStep = 'bag' | 'checkout'

interface ModalState {
  product: HoneyProduct
  variantId: string
}

interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  drawerStep: DrawerStep
  currency: CurrencyCode
  promoCode: string
  discountRate: number
  totalCount: number
  subtotalQAR: number
  discountQAR: number
  deliveryFeeQAR: number
  totalQAR: number
  freeDeliveryRemainingQAR: number
  activeModal: ModalState | null
  setCurrency: (currency: CurrencyCode) => void
  setDrawerStep: (step: DrawerStep) => void
  applyPromoCode: (code: string) => boolean
  clearPromoCode: () => void
  openCart: (step?: DrawerStep) => void
  closeCart: () => void
  openProductModal: (product: HoneyProduct, variantId?: string) => void
  closeProductModal: () => void
  addItem: (
    product: HoneyProduct,
    variant?: ProductVariant,
    quantity?: number,
    options?: { openStep?: DrawerStep; silent?: boolean }
  ) => void
  removeItem: (key: string) => void
  updateQuantity: (key: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [currency, setCurrencyState] = useState<CurrencyCode>('QAR')
  const [promoCode, setPromoCode] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [drawerStep, setDrawerStep] = useState<DrawerStep>('bag')
  const [activeModal, setActiveModal] = useState<ModalState | null>(null)
  const [hydrated, setHydrated] = useState(false)

  // Hydrate persisted cart & currency from localStorage
  useEffect(() => {
    try {
      const savedCurrency = window.localStorage.getItem(CURRENCY_STORAGE_KEY)
      if (savedCurrency === 'QAR' || savedCurrency === 'USD') {
        setCurrencyState(savedCurrency)
      }

      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY)
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as PersistedCartEntry[]
        if (Array.isArray(parsed)) {
          const restored: CartItem[] = []
          for (const entry of parsed) {
            const product = HONEY_PRODUCTS.find((p) => p.id === entry.productId)
            if (!product) continue
            const variant =
              product.variants.find((v) => v.id === entry.variantId) ??
              getDefaultVariant(product)
            const qty = Math.max(1, Math.min(99, Math.floor(Number(entry.quantity) || 1)))
            restored.push({
              key: `${product.id}::${variant.id}`,
              product,
              variant,
              quantity: qty,
            })
          }
          setItems(restored)
        }
      }
    } catch {
      // Ignore malformed localStorage gracefully
    } finally {
      setHydrated(true)
    }
  }, [])

  // Persist cart items
  useEffect(() => {
    if (!hydrated) return
    try {
      const compact: PersistedCartEntry[] = items.map((i) => ({
        productId: i.product.id,
        variantId: i.variant.id,
        quantity: i.quantity,
      }))
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact))
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated])

  // Persist currency
  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next)
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, next)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const openCart = useCallback((step: DrawerStep = 'bag') => {
    setDrawerStep(step)
    setIsOpen(true)
  }, [])

  const closeCart = useCallback(() => {
    setIsOpen(false)
  }, [])

  const openProductModal = useCallback((product: HoneyProduct, variantId?: string) => {
    setActiveModal({
      product,
      variantId: variantId ?? product.defaultVariantId,
    })
  }, [])

  const closeProductModal = useCallback(() => {
    setActiveModal(null)
  }, [])

  const addItem = useCallback(
    (
      product: HoneyProduct,
      variant?: ProductVariant,
      quantity = 1,
      options?: { openStep?: DrawerStep; silent?: boolean }
    ) => {
      const chosenVariant = variant ?? getDefaultVariant(product)
      const key = `${product.id}::${chosenVariant.id}`

      setItems((prev) => {
        const existing = prev.find((i) => i.key === key)
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: Math.min(99, i.quantity + quantity) } : i
          )
        }
        return [...prev, { key, product, variant: chosenVariant, quantity }]
      })

      if (!options?.silent) {
        toast({
          title: 'Added to your honey bag',
          description: `${quantity} × ${product.name} (${chosenVariant.label})`,
        })
      }

      setDrawerStep(options?.openStep ?? 'bag')
      setIsOpen(true)
    },
    []
  )

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }, [])

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.key !== key))
      return
    }
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, quantity: Math.min(99, quantity) } : i))
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
    setPromoCode('')
    setDrawerStep('bag')
  }, [])

  const applyPromoCode = useCallback((rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase()
    if (STORE_CONFIG.promoCodes[normalized]) {
      setPromoCode(normalized)
      toast({
        title: `Promo ${normalized} applied!`,
        description: `${Math.round(STORE_CONFIG.promoCodes[normalized] * 100)}% off your honey order.`,
      })
      return true
    }
    toast({
      title: 'Invalid promo code',
      description: 'Try code HONEY10 for 10% off your order.',
    })
    return false
  }, [])

  const clearPromoCode = useCallback(() => {
    setPromoCode('')
  }, [])

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotalQAR = items.reduce(
    (sum, item) => sum + item.variant.priceQAR * item.quantity,
    0
  )
  const discountRate = promoCode ? STORE_CONFIG.promoCodes[promoCode] ?? 0 : 0
  const discountQAR = Math.round(subtotalQAR * discountRate)
  const afterDiscountQAR = Math.max(0, subtotalQAR - discountQAR)
  const freeDeliveryRemainingQAR = Math.max(
    0,
    STORE_CONFIG.freeDeliveryThresholdQAR - afterDiscountQAR
  )
  const deliveryFeeQAR =
    items.length === 0 || afterDiscountQAR >= STORE_CONFIG.freeDeliveryThresholdQAR
      ? 0
      : STORE_CONFIG.standardDeliveryFeeQAR
  const totalQAR = afterDiscountQAR + deliveryFeeQAR

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        drawerStep,
        currency,
        promoCode,
        discountRate,
        totalCount,
        subtotalQAR,
        discountQAR,
        deliveryFeeQAR,
        totalQAR,
        freeDeliveryRemainingQAR,
        activeModal,
        setCurrency,
        setDrawerStep,
        applyPromoCode,
        clearPromoCode,
        openCart,
        closeCart,
        openProductModal,
        closeProductModal,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
