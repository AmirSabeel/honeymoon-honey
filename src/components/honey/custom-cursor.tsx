'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isPointer, setIsPointer] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 26, stiffness: 320, mass: 0.45 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsVisible(true)

      const target = e.target as HTMLElement
      const isInteractive =
        target.closest('a, button, [role="button"], input, textarea, select') !== null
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
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
        style={{ x: cursorXSpring, y: cursorYSpring }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isClicking ? 0.8 : isPointer ? 1.55 : 1,
        }}
        transition={{ duration: 0.18 }}
      >
        <div
          className="rounded-full border border-honey-gold/70"
          style={{
            width: '32px',
            height: '32px',
            marginLeft: '-16px',
            marginTop: '-16px',
          }}
        />
      </motion.div>

      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block"
        style={{ x: cursorX, y: cursorY }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isClicking ? 1.45 : isPointer ? 0.5 : 1,
        }}
        transition={{ duration: 0.14 }}
      >
        <div
          className="rounded-full bg-honey-amber"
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

