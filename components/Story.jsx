'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { restaurant } from '@/lib/data'

// Count-up hook — triggers when element enters view
function useCountUp(target, isInView) {
  const [count, setCount] = useState(0)
  const numTarget = parseInt(target.replace(/\D/g, ''), 10)
  const suffix = target.replace(/[0-9]/g, '')

  useEffect(() => {
    if (!isInView || isNaN(numTarget)) return
    let current = 0
    const step = Math.max(1, Math.ceil(numTarget / 60))
    const interval = setInterval(() => {
      current += step
      if (current >= numTarget) {
        setCount(numTarget)
        clearInterval(interval)
      } else {
        setCount(current)
      }
    }, 1000 / 60)
    return () => clearInterval(interval)
  }, [isInView, numTarget])

  return `${count}${suffix}`
}

function Stat({ stat, isInView }) {
  const value = useCountUp(stat.number, isInView)
  return (
    <div className="text-center px-6">
      <p className="font-display font-bold text-accent leading-none mb-1" style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}>
        {value}
      </p>
      <p className="font-body font-light text-text-muted uppercase" style={{ fontSize: '0.65rem', letterSpacing: '0.25em' }}>
        {stat.label}
      </p>
    </div>
  )
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

export default function Story() {
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, amount: 0.5 })

  return (
    <section id="story" className="flex flex-col md:flex-row min-h-[600px]">

      {/* Left: Image (45%) */}
      <motion.div
        className="relative w-full md:w-[45%] min-h-[360px] md:min-h-full overflow-hidden"
        initial={{ opacity: 0, scale: 1.05 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <Image
          src={restaurant.story.image}
          alt={restaurant.story.imageAlt}
          fill
          className="object-cover"
          style={{ filter: 'sepia(20%) brightness(0.95)' }}
          sizes="(max-width: 768px) 100vw, 45vw"
        />
        {/* Grain */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
            opacity: 0.04,
          }}
        />
      </motion.div>

      {/* Right: Story content (55%) */}
      <motion.div
        className="w-full md:w-[55%] bg-ivory px-10 lg:px-20 py-20 lg:py-section flex flex-col justify-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.p
          variants={itemVariants}
          className="font-mono text-accent uppercase mb-4"
          style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
        >
          Our Story
        </motion.p>

        <motion.h2
          variants={itemVariants}
          className="font-display font-semibold text-warm-black leading-tight mb-8"
          style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', maxWidth: '480px' }}
        >
          {restaurant.story.headline.split(' / ').map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && (
                <>
                  <span className="text-accent mx-2">/</span>
                  <br />
                </>
              )}
            </span>
          ))}
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="font-body font-light text-warm-black text-sm leading-loose mb-8 max-w-[440px]"
        >
          {restaurant.story.paragraph1}
        </motion.p>

        {/* Pull quote */}
        <motion.blockquote
          variants={itemVariants}
          className="border-l-2 border-accent pl-5 mb-8"
        >
          <p className="font-display italic text-accent text-lg leading-snug">
            {restaurant.story.pullQuote}
          </p>
        </motion.blockquote>

        <motion.p
          variants={itemVariants}
          className="font-body font-light text-warm-black text-sm leading-loose mb-12 max-w-[440px]"
        >
          {restaurant.story.paragraph2}
        </motion.p>

        {/* Stats */}
        <motion.div
          ref={statsRef}
          variants={itemVariants}
          className="flex flex-wrap items-center gap-y-6"
        >
          {restaurant.story.stats.map((stat, i) => (
            <div key={i} className="flex items-center">
              {i > 0 && <div className="w-px h-10 bg-divider mx-4" />}
              <Stat stat={stat} isInView={statsInView} />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
