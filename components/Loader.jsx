'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { restaurant } from '@/lib/data'

export default function Loader({ onComplete }) {
  const [show, setShow] = useState(false)

  // Keep a stable ref to the latest onComplete so the mount-effect below
  // doesn't need it as a dependency. The parent typically passes a new
  // inline function on every render; depending on it directly would
  // re-run that effect (and re-check sessionStorage) unnecessarily.
  // Updating the ref happens in its own effect, not during render —
  // mutating a ref during render isn't safe under concurrent rendering.
  const onCompleteRef = useRef(onComplete)
  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem('gokul_loader_seen')
    if (alreadySeen) {
      // Skip loader, immediately tell parent we're done
      onCompleteRef.current?.()
      return
    }
    // Intentional: `show` starts false so server and client render
    // identically on first paint (no hydration mismatch). Whether the
    // loader should play at all is only knowable client-side, after
    // mount, via sessionStorage — so this is the one deliberate place
    // we flip it, not an accidental cascading update.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShow(true)
    sessionStorage.setItem('gokul_loader_seen', 'true')
    // After all inner animations finish (≈2s), trigger exit
    const timer = setTimeout(() => setShow(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence onExitComplete={() => onCompleteRef.current?.()}>
      {show && (
        <motion.div
          className="fixed inset-0 bg-ivory z-[99999] flex flex-col items-center justify-center"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Restaurant name */}
          <motion.p
            className="font-display font-medium text-warm-black uppercase tracking-widest text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {restaurant.name}
          </motion.p>

          {/* Expanding line */}
          <motion.div
            className="h-px bg-accent mt-4"
            initial={{ scaleX: 0, width: 80 }}
            animate={{ scaleX: 1, width: 80 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ originX: 0 }}
          />

          {/* Est. year */}
          <motion.p
            className="font-mono text-text-muted uppercase mt-3"
            style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.7 }}
          >
            Est. {restaurant.established}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
