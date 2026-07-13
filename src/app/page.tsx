'use client'

import { CustomCursor } from '@/components/coffee/custom-cursor'
import { ScrollProgress } from '@/components/coffee/scroll-progress'
import { Navbar } from '@/components/coffee/navbar'
import { Hero } from '@/components/coffee/hero'
import { Marquee } from '@/components/coffee/marquee'
import { Categories } from '@/components/coffee/categories'
import { Story } from '@/components/coffee/story'
import { Shakes } from '@/components/coffee/shakes'
import { Blogs } from '@/components/coffee/blogs'
import { Newsletter } from '@/components/coffee/newsletter'
import { Footer } from '@/components/coffee/footer'

export default function Home() {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="min-h-screen flex flex-col bg-cream">
        <Hero />
        <Marquee />
        <Categories />
        <Story />
        <Shakes />
        <Blogs />
        <Newsletter />
        <Footer />
      </main>
    </>
  )
}
