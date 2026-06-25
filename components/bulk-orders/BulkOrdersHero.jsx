'use client'

import { motion } from 'motion/react'
import { bulkOrdersHero } from '@/lib/data'

export default function BulkOrdersHero() {
  return (
    <section className="bg-ivory pt-36 pb-16 px-6 text-center border-b border-divider">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <p
          className="font-mono text-text-muted uppercase mb-5"
          style={{ fontSize: '0.65rem', letterSpacing: '0.5em' }}
        >
          {bulkOrdersHero.label}
        </p>

        <h1
          className="font-display font-bold text-warm-black leading-[1.05] mb-6 whitespace-pre-line"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
        >
          {bulkOrdersHero.headline}
        </h1>

        <p
          className="font-display italic text-accent mx-auto"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', maxWidth: '560px' }}
        >
          {bulkOrdersHero.subtext}
        </p>

        <div className="flex items-center justify-center gap-3 mt-8">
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
