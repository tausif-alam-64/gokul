'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { signatureDishes } from '@/lib/data'

function Dish({ dish, index }) {
  const isEven = index % 2 === 0
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.div
      className={`flex flex-col md:flex-row ${isEven ? '' : 'md:flex-row-reverse'} min-h-[520px]`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Image side — 60% */}
      <motion.div
        className="relative w-full md:w-[60%] min-h-[300px] md:min-h-full overflow-hidden"
        variants={{
          hidden: { opacity: 0, x: isEven ? -60 : 60 },
          visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] },
          },
        }}
      >
        <Image
          src={dish.image}
          alt={dish.imageAlt}
          fill
          className="object-cover transition-transform duration-700 ease-out hover:scale-105"
          sizes="(max-width: 768px) 100vw, 60vw"
        />
        {/* Warm overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'rgba(60,30,10,0.15)', mixBlendMode: 'multiply' }}
        />
      </motion.div>

      {/* Text side — 40% */}
      <motion.div
        className="relative w-full md:w-[40%] bg-ivory flex items-center px-10 lg:px-16 py-16 overflow-hidden"
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] },
          },
        }}
      >
        {/* Decorative background number */}
        <span
          className="absolute font-display font-light text-divider select-none pointer-events-none"
          style={{
            fontSize: 'clamp(6rem, 12vw, 9rem)',
            lineHeight: 1,
            top: '10px',
            right: isEven ? '20px' : 'auto',
            left: isEven ? 'auto' : '20px',
            zIndex: 0,
          }}
        >
          {num}
        </span>

        <div className="relative z-10">
          <h3
            className="font-display font-semibold text-warm-black leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)' }}
          >
            {dish.name}
          </h3>

          <div className="w-10 h-px bg-accent mb-4" />

          <p
            className="font-mono text-text-muted uppercase mb-4"
            style={{ fontSize: '0.65rem', letterSpacing: '0.2em' }}
          >
            {dish.ingredients}
          </p>

          <p className="font-body font-light text-warm-black text-sm leading-relaxed mb-6 max-w-xs">
            {dish.description}
          </p>

          <div className="flex items-center justify-between">
            <span className="font-mono text-accent text-sm">{dish.price}</span>
            <span className="font-mono text-text-muted text-xs uppercase" style={{ letterSpacing: '0.2em' }}>
              {dish.priceNote}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function SignatureDishes() {
  return (
    <section className="bg-ivory py-20 lg:py-section">
      {/* Section header */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 mb-16">
        <p
          className="font-mono text-accent uppercase mb-4"
          style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
        >
          Signature Creations
        </p>
        <motion.h2
          className="font-display font-semibold text-warm-black leading-none"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Crafted with intention.
        </motion.h2>
      </div>

      {/* Dishes */}
      <div className="flex flex-col">
        {signatureDishes.map((dish, i) => (
          <Dish key={dish.id} dish={dish} index={i} />
        ))}
      </div>
    </section>
  )
}
