'use client'

import { motion } from 'motion/react'
import { restaurant } from '@/lib/data'

export default function VisitHero() {
  return (
    <section className="bg-ivory pt-36 pb-12 px-6 text-center border-b border-divider">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <p
          className="font-mono text-text-muted uppercase mb-5"
          style={{ fontSize: '0.65rem', letterSpacing: '0.5em' }}
        >
          {restaurant.city}, Uttar Pradesh
        </p>

        <h1
          className="font-display font-bold text-warm-black leading-[1.05] mb-4"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)' }}
        >
          Visit Us
        </h1>

        <p
          className="font-display italic text-accent mx-auto"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', maxWidth: '480px' }}
        >
          {restaurant.addressShort} — right in front of Hotel Shyam Inn.
        </p>
      </motion.div>
    </section>
  )
}
