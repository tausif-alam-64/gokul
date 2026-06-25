'use client'

import { motion } from 'motion/react'
import { restaurant } from '@/lib/data'

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

export default function OpeningStatement() {
  const words = restaurant.openingStatement.replace(/\n/g, ' \n ').split(' ')

  return (
    <section className="grain-texture relative bg-warm-black flex items-center justify-center py-32 px-6">
      <div className="relative z-10 text-center max-w-3xl">

        {/* Top rule */}
        <motion.div
          className="h-px bg-accent mx-auto mb-8"
          initial={{ scaleX: 0, width: 80 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ originX: 0.5 }}
        />

        {/* Statement — word by word */}
        <motion.h2
          className="font-display italic font-normal text-ivory leading-snug"
          style={{ fontSize: 'clamp(1.6rem, 4vw, 2.75rem)' }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          {words.map((word, i) =>
            word === '\n' ? (
              <br key={i} />
            ) : (
              <motion.span
                key={i}
                variants={wordVariants}
                className="inline-block mr-[0.3em]"
              >
                {word}
              </motion.span>
            )
          )}
        </motion.h2>

        {/* Bottom rule */}
        <motion.div
          className="h-px bg-accent mx-auto mt-8 mb-5"
          initial={{ scaleX: 0, width: 80 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ originX: 0.5 }}
        />

        {/* Attribution */}
        <motion.p
          className="font-mono text-accent-light uppercase"
          style={{ fontSize: '0.65rem', letterSpacing: '0.35em' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          — {restaurant.name}, {restaurant.city}, since {restaurant.established}
        </motion.p>
      </div>
    </section>
  )
}
