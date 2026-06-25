'use client'

import { motion } from 'motion/react'
import { faqHero } from '@/lib/data'

export default function FaqHero() {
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
          Good to Know
        </p>
        <h1
          className="font-display font-bold text-warm-black leading-[1.05] mb-4 whitespace-pre-line"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 4.5rem)' }}
        >
          {faqHero.headline}
        </h1>
        <p
          className="font-display italic text-accent mx-auto"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', maxWidth: '480px' }}
        >
          {faqHero.subtext}
        </p>
      </motion.div>
    </section>
  )
}
