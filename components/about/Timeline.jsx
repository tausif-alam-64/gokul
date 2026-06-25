'use client'

import { motion } from 'motion/react'
import { timeline } from '@/lib/data'

function TimelineItem({ item, index, isLast }) {
  return (
    <motion.div
      className="relative flex gap-6 md:gap-10 pb-12 last:pb-0"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Year + line */}
      <div className="flex flex-col items-center flex-shrink-0 w-20 md:w-28">
        <span
          className="font-mono text-accent uppercase font-medium"
          style={{ fontSize: '0.85rem', letterSpacing: '0.05em' }}
        >
          {item.year}
        </span>
        <span className="w-2.5 h-2.5 rounded-full bg-accent mt-3 flex-shrink-0" />
        {!isLast && <span className="w-px flex-1 bg-divider mt-2" />}
      </div>

      {/* Content */}
      <div className="pb-2">
        <h3 className="font-display font-semibold text-warm-black leading-tight mb-2" style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.7rem)' }}>
          {item.title}
        </h3>
        <p className="font-body font-light text-text-muted text-sm leading-relaxed max-w-md">
          {item.description}
        </p>
      </div>
    </motion.div>
  )
}

export default function Timeline() {
  return (
    <section className="bg-ivory py-20 lg:py-section px-6 lg:px-12 border-t border-divider">
      <div className="max-w-[900px] mx-auto">
        <div className="mb-14">
          <motion.p
            className="font-mono text-accent uppercase mb-3"
            style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            The Long Version
          </motion.p>
          <motion.h2
            className="font-display font-semibold text-warm-black leading-none"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Twenty-five years, five chapters.
          </motion.h2>
        </div>

        <div>
          {timeline.map((item, i) => (
            <TimelineItem key={item.year} item={item} index={i} isLast={i === timeline.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
