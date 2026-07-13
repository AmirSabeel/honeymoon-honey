'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isPointer, setIsPointer] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    if (typeof window === 'undefined') return
    // Disable on mobile / touch
    if (window.matchMedia('(max-width: 768px)').matches) return

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsVisible(true)

      const target = e.target as HTMLElement
      const isInteractive =
        target.closest('a, button, [role="button"], input, textarea, .cursor-target') !== null
      setIsPointer(isInteractive)
    }

    const handleDown = () => setIsClicking(true)
    const handleUp = () => setIsClicking(false)
    const handleLeave = () => setIsVisible(false)

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [cursorX, cursorY])

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isClicking ? 0.8 : isPointer ? 1.6 : 1,
        }}
        transition={{ duration: 0.2 }}
      >
        <div
          className="rounded-full border-2 border-tan"
          style={{
            width: '36px',
            height: '36px',
            marginLeft: '-18px',
            marginTop: '-18px',
          }}
        />
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isClicking ? 1.4 : isPointer ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      >
        <div
          className="rounded-full bg-coffee"
          style={{
            width: '8px',
            height: '8px',
            marginLeft: '-4px',
            marginTop: '-4px',
          }}
        />
      </motion.div>
    </>
  )
}
