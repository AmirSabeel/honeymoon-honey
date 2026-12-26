'use client'

import { CartProvider } from '@/components/honey/cart-context'
import { CartDrawer } from '@/components/honey/cart-drawer'
import { ProductModal } from '@/components/honey/product-modal'
import { WhatsAppFloat } from '@/components/honey/whatsapp-float'
import { CustomCursor } from '@/components/honey/custom-cursor'
import { ScrollProgress } from '@/components/honey/scroll-progress'
import { Navbar } from '@/components/honey/navbar'
import { Hero } from '@/components/honey/hero'
import { Marquee } from '@/components/honey/marquee'
import { SidrShowcase } from '@/components/honey/sidr-showcase'
import { Collection } from '@/components/honey/collection'
import { Story } from '@/components/honey/story'
import { ManukaShowcase } from '@/components/honey/manuka-showcase'
import { Journal } from '@/components/honey/journal'
import { Newsletter } from '@/components/honey/newsletter'
import { Footer } from '@/components/honey/footer'

export default function Home() {
  return (
    <CartProvider>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <ProductModal />
      <CartDrawer />
      <WhatsAppFloat />
      <main className="min-h-screen flex flex-col bg-cream">
        <Hero />
        <Marquee />
        <SidrShowcase />
        <Collection />
        <Story />
        <ManukaShowcase />
        <Journal />
        <Newsletter />
        <Footer />
      </main>
    </CartProvider>
  )
}
