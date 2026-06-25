'use client'

import { motion } from 'motion/react'
import { Flame, Sun, Hand, Scale } from 'lucide-react'
import { values } from '@/lib/data'

const iconMap = {
  flame: Flame,
  sun: Sun,
  hand: Hand,
  scale: Scale,
}

function ValueTile({ value, index }) {
  const Icon = iconMap[value.icon] || Flame
  return (
    <motion.div
      className="flex flex-col"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Icon size={22} className="text-accent mb-5" strokeWidth={1.5} />
      <h3 className="font-display font-semibold text-warm-black leading-tight mb-3" style={{ fontSize: '1.25rem' }}>
        {value.title}
      </h3>
      <p className="font-body font-light text-text-muted text-sm leading-relaxed">
        {value.description}
      </p>
    </motion.div>
  )
}

export default function Philosophy() {
  return (
    <section className="bg-ivory py-20 lg:py-section px-6 lg:px-12 border-t border-divider">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-14">
          <motion.p
            className="font-mono text-accent uppercase mb-3"
            style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            What We Won&apos;t Compromise On
          </motion.p>
          <motion.h2
            className="font-display font-semibold text-warm-black leading-none"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Four rules, never broken.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {values.map((value, i) => (
            <ValueTile key={value.id} value={value} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
