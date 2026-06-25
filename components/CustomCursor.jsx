'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export default function CustomCursor() {
  const [visible, setVisible] = useState(false)
  const [isPointer, setIsPointer] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const ringX = useSpring(mouseX, { stiffness: 150, damping: 20 })
  const ringY = useSpring(mouseY, { stiffness: 150, damping: 20 })

  useEffect(() => {
    // Only activate on non-touch devices
    if (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0) return

    // Intentional: `visible` starts false so server and client render the
    // same thing (nothing) on first paint. Touch support is only reliably
    // knowable client-side after mount, so this is the one deliberate
    // place we flip it — not an accidental cascading update.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(true)
    document.documentElement.style.cursor = 'none'

    const onMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const onOver = (e) => {
      const el = e.target
      const clickable = el.closest('a, button, [data-cursor="pointer"]')
      setIsPointer(!!clickable)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.documentElement.style.cursor = ''
    }
  }, [mouseX, mouseY])

  if (!visible) return null

  return (
    <>
      {/* Inner dot — follows exactly */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ scale: isPointer ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      >
        <div className="w-2 h-2 rounded-full bg-accent" />
      </motion.div>

      {/* Outer ring — lags with spring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ scale: isPointer ? 1.8 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="w-8 h-8 rounded-full border border-accent/50" />
      </motion.div>
    </>
  )
}
