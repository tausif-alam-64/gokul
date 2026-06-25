'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { occasions, restaurant } from '@/lib/data'

function OccasionTile({ occasion, index }) {
  const waLink = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(occasion.whatsappMessage)}`

  return (
    <motion.a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden min-h-[360px] lg:min-h-[440px]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Image
        src={occasion.image}
        alt={occasion.imageAlt}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      {/* Gradient overlay — darker at bottom for text legibility */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(15,12,8,0.92) 0%, rgba(15,12,8,0.35) 55%, rgba(15,12,8,0.05) 100%)' }}
      />

      <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-10">
        <p className="font-display italic text-accent-light text-sm mb-1">{occasion.nameHindi}</p>
        <h3 className="font-display font-semibold text-ivory leading-tight mb-3" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
          {occasion.name}
        </h3>
        <p className="font-body font-light text-ivory/70 text-sm leading-relaxed mb-4 max-w-sm">
          {occasion.description}
        </p>
        <p className="font-mono text-accent-light uppercase mb-4" style={{ fontSize: '0.6rem', letterSpacing: '0.2em' }}>
          {occasion.leadTime}
        </p>
        <span className="inline-flex items-center gap-2 font-body text-xs uppercase text-ivory" style={{ letterSpacing: '0.15em' }}>
          Enquire on WhatsApp
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
        </span>
      </div>
    </motion.a>
  )
}

export default function OccasionGrid() {
  return (
    <section className="bg-ivory py-20 lg:py-section px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-12">
          <motion.p
            className="font-mono text-accent uppercase mb-3"
            style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Choose an Occasion
          </motion.p>
          <motion.h2
            className="font-display font-semibold text-warm-black leading-none"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            What are we celebrating?
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {occasions.map((occasion, i) => (
            <OccasionTile key={occasion.id} occasion={occasion} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
