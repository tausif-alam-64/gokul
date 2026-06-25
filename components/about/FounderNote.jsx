'use client'

import { motion } from 'motion/react'
import { founderNote } from '@/lib/data'

export default function FounderNote() {
  return (
    <section className="grain-texture relative bg-warm-black py-24 lg:py-section px-6">
      <motion.div
        className="relative z-10 max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <p
          className="font-mono text-accent-light uppercase text-center mb-10"
          style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
        >
          A Note From the Kitchen
        </p>

        <div className="space-y-6">
          {founderNote.paragraphs.map((para, i) => (
            <motion.p
              key={i}
              className={
                i === 0
                  ? 'font-display italic text-ivory leading-relaxed'
                  : 'font-body font-light text-ivory/70 leading-relaxed text-sm md:text-base'
              }
              style={i === 0 ? { fontSize: 'clamp(1.2rem, 2vw, 1.6rem)' } : undefined}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {para}
            </motion.p>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 text-center">
          <p className="font-display italic text-ivory/80" style={{ fontSize: '1.1rem' }}>
            {founderNote.signature}
          </p>
          <p className="font-mono text-ivory/40 uppercase mt-2" style={{ fontSize: '0.6rem', letterSpacing: '0.25em' }}>
            {founderNote.name} · {founderNote.role}
          </p>
        </div>
      </motion.div>
    </section>
  )
}
