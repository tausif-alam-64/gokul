'use client'

import { motion } from 'motion/react'
import { restaurant } from '@/lib/data'

export default function MenuHero() {
  return (
    <section className="bg-ivory pt-36 pb-12 px-6 text-center border-b border-divider">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {/* Mono label */}
        <p
          className="font-mono text-text-muted uppercase mb-5"
          style={{ fontSize: '0.65rem', letterSpacing: '0.5em' }}
        >
          {restaurant.name} · {restaurant.city}
        </p>

        {/* Main title */}
        <h1
          className="font-display font-bold text-warm-black uppercase mb-4"
          style={{ fontSize: 'clamp(3.5rem, 9vw, 7rem)', letterSpacing: '0.06em', lineHeight: 0.95 }}
        >
          Our Menu
        </h1>

        {/* Italic subtitle */}
        <p
          className="font-display italic font-normal text-accent"
          style={{ fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', letterSpacing: '0.02em' }}
        >
          Thoughtfully crafted. Rooted in tradition.
        </p>

        {/* Ornamental divider */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <div className="h-px w-16 bg-divider" />
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 0 L7.5 4.5 L12 6 L7.5 7.5 L6 12 L4.5 7.5 L0 6 L4.5 4.5 Z" fill="#C07A45" />
          </svg>
          <div className="h-px w-16 bg-divider" />
        </div>
      </motion.div>
    </section>
  )
}
