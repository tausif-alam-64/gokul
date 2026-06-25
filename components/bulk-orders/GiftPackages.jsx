'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { giftPackages, restaurant } from '@/lib/data'

function PackageColumn({ pkg, index }) {
  const waLink = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(
    `Hi, I'd like to enquire about "${pkg.name}" for a bulk order. Could you share more details?`
  )}`

  return (
    <motion.div
      className="flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="relative w-full h-64 overflow-hidden mb-6">
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-warm-black/10" />
      </div>

      <h3 className="font-display font-semibold text-warm-black leading-tight mb-2" style={{ fontSize: '1.6rem' }}>
        {pkg.name}
      </h3>

      <p className="font-mono text-text-muted uppercase mb-1" style={{ fontSize: '0.6rem', letterSpacing: '0.15em' }}>
        {pkg.contents}
      </p>
      <p className="font-mono text-accent uppercase mb-5" style={{ fontSize: '0.6rem', letterSpacing: '0.15em' }}>
        {pkg.servesApprox}
      </p>

      <p className="font-body font-light text-warm-black text-sm leading-relaxed mb-6 flex-1">
        {pkg.description}
      </p>

      <div className="flex items-baseline justify-between pt-5 border-t border-divider mb-5">
        <span className="font-display font-medium text-accent" style={{ fontSize: '1.3rem' }}>
          {pkg.priceRange}
        </span>
      </div>

      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 font-body text-xs uppercase text-warm-black"
        style={{ letterSpacing: '0.15em' }}
      >
        Enquire on WhatsApp
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
      </a>
    </motion.div>
  )
}

export default function GiftPackages() {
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
            Starting Points
          </motion.p>
          <motion.h2
            className="font-display font-semibold text-warm-black leading-none mb-4"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            A few boxes to start from.
          </motion.h2>
          <p className="font-body font-light text-text-muted text-sm max-w-md">
            Every box here is a starting point, not a fixed menu. Tell us your budget and headcount on WhatsApp and we&apos;ll adjust accordingly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {giftPackages.map((pkg, i) => (
            <PackageColumn key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
