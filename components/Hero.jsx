'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { restaurant } from '@/lib/data'

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

export default function Hero({ isLoaded }) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

  return (
    <section ref={heroRef} className="relative flex flex-col md:flex-row min-h-dvh overflow-hidden">

      {/* ── Left: Atmospheric Image (60%) ── */}
      <div className="relative w-full md:w-[60%] overflow-hidden min-h-[50vh] md:min-h-dvh">
        <motion.div className="absolute inset-0" style={{ y: imageY }}>
          <Image
            src={restaurant.heroImage}
            alt={restaurant.heroImageAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        </motion.div>
        {/* Warm overlay */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: 'rgba(60,30,10,0.25)',
            mixBlendMode: 'multiply',
          }}
        />
        {/* Grain overlay */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
            opacity: 0.04,
          }}
        />
        {/* Hindi name overlaid bottom-left of image */}
        <motion.p
          className="absolute bottom-8 left-8 z-20 font-display italic text-ivory/50 text-3xl select-none"
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          {restaurant.nameHindi}
        </motion.p>
      </div>

      {/* ── Right: Content Panel (40%) ── */}
      <div className="relative w-full md:w-[40%] bg-ivory flex items-center min-h-[50vh] md:min-h-dvh">
        <motion.div
          className="px-10 lg:px-16 py-16 w-full"
          variants={containerVariants}
          initial="hidden"
          animate={isLoaded ? 'visible' : 'hidden'}
        >
          {/* Est. label */}
          <motion.p
            variants={itemVariants}
            className="font-mono text-text-muted uppercase mb-12"
            style={{ fontSize: '0.7rem', letterSpacing: '0.4em' }}
          >
            Est. {restaurant.established}
          </motion.p>

          {/* Restaurant name */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-bold text-warm-black leading-none mb-5"
            style={{ fontSize: 'clamp(3rem, 5vw, 5rem)' }}
          >
            {restaurant.name}
          </motion.h1>

          {/* Thin rule */}
          <motion.div
            variants={itemVariants}
            className="w-14 h-px bg-accent mb-6"
          />

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="font-display italic text-text-muted text-lg leading-relaxed mb-10 max-w-xs"
          >
            {restaurant.tagline}
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-8"
          >
            <Link
              href="/menu"
              className="group font-body font-normal border px-4 py-3 border-accent rounded-full text-sm text-warm-black uppercase flex items-center gap-2"
              style={{ letterSpacing: '0.15em' }}
            >
              Explore Menu
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
            </Link>
            <Link
              href="/#reserve"
              className="font-body text-sm bg-accent text-ivory px-6 py-3 rounded-full transition-all duration-300 hover:bg-[#9A5A30] hover:scale-105"
              style={{ letterSpacing: '0.1em' }}
            >
              Visit Us
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={itemVariants}
            className="hidden md:flex items-center gap-3 mt-16"
          >
            <div className="relative w-px h-10 bg-divider overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 w-full bg-accent"
                animate={{ height: ['0%', '100%', '100%'], top: ['0%', '0%', '100%'], opacity: [1, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                style={{ height: '50%' }}
              />
            </div>
            <span className="font-mono text-text-muted uppercase" style={{ fontSize: '0.6rem', letterSpacing: '0.3em' }}>
              Scroll
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
