'use client'

import { motion } from 'motion/react'
import { howItWorks, bulkOrdersInfo } from '@/lib/data'

function Step({ step, index }) {
  return (
    <motion.div
      className="relative flex-1 px-2"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <p
        className="font-display font-light text-divider leading-none mb-4 select-none"
        style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}
      >
        {step.step}
      </p>
      <h3 className="font-display font-semibold text-warm-black leading-tight mb-3" style={{ fontSize: '1.4rem' }}>
        {step.title}
      </h3>
      <p className="font-body font-light text-text-muted text-sm leading-relaxed max-w-xs">
        {step.description}
      </p>
    </motion.div>
  )
}

export default function HowItWorks() {
  return (
    <section className="bg-ivory py-20 lg:py-section px-6 lg:px-12 border-t border-divider">
      <div className="max-w-[1280px] mx-auto">
        <motion.p
          className="font-mono text-accent uppercase mb-3"
          style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          How It Works
        </motion.p>
        <motion.h2
          className="font-display font-semibold text-warm-black leading-none mb-14"
          style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          No checkout. Just a conversation.
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-10 md:gap-6 mb-16">
          {howItWorks.map((step, i) => (
            <Step key={step.step} step={step} index={i} />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-10 pt-10 border-t border-divider">
          <p className="font-body font-light text-text-muted text-xs leading-relaxed max-w-xs">
            <span className="text-accent font-mono uppercase" style={{ fontSize: '0.6rem', letterSpacing: '0.15em' }}>Minimum order — </span>
            <br />{bulkOrdersInfo.minimumOrder}
          </p>
          <p className="font-body font-light text-text-muted text-xs leading-relaxed max-w-xs">
            <span className="text-accent font-mono uppercase" style={{ fontSize: '0.6rem', letterSpacing: '0.15em' }}>Lead time — </span>
            <br />{bulkOrdersInfo.generalLeadTime}
          </p>
          <p className="font-body font-light text-text-muted text-xs leading-relaxed max-w-xs">
            <span className="text-accent font-mono uppercase" style={{ fontSize: '0.6rem', letterSpacing: '0.15em' }}>Custom requests — </span>
            <br />{bulkOrdersInfo.customNote}
          </p>
        </div>
      </div>
    </section>
  )
}
