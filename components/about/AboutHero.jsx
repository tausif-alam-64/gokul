'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { aboutHero } from '@/lib/data'

export default function AboutHero() {
  return (
    <section className="relative flex flex-col md:flex-row min-h-[70vh] md:min-h-[80vh] pt-16 md:pt-20">
      {/* Text side */}
      <div className="w-full md:w-[50%] bg-ivory flex items-center px-8 md:px-14 lg:px-20 py-16 md:py-0 order-2 md:order-1">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p
            className="font-mono text-text-muted uppercase mb-5"
            style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
          >
            Our Story
          </p>
          <h1
            className="font-display font-bold text-warm-black leading-[1.05] mb-6 whitespace-pre-line"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
          >
            {aboutHero.headline}
          </h1>
          <p
            className="font-display italic text-text-muted leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 1.6vw, 1.2rem)', maxWidth: '480px' }}
          >
            {aboutHero.subtext}
          </p>
        </motion.div>
      </div>

      {/* Image side */}
      <div className="relative w-full md:w-[50%] min-h-[320px] md:min-h-full order-1 md:order-2 overflow-hidden">
        <Image
          src={aboutHero.image}
          alt={aboutHero.imageAlt}
          fill
          priority
          className="object-cover"
          style={{ filter: 'sepia(15%) brightness(0.96)' }}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
            opacity: 0.04,
          }}
        />
      </div>
    </section>
  )
}
