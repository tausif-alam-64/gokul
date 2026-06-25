'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { galleryImages } from '@/lib/data'

// Grid layout config for each image slot
const gridConfig = [
  { colSpan: 'md:col-span-2', rowSpan: 'md:row-span-2' }, // large
  { colSpan: 'md:col-span-1', rowSpan: 'md:row-span-2' }, // portrait tall
  { colSpan: 'md:col-span-1', rowSpan: 'md:row-span-1' }, // small
  { colSpan: 'md:col-span-1', rowSpan: 'md:row-span-1' }, // small
  { colSpan: 'md:col-span-2', rowSpan: 'md:row-span-1' }, // wide
  { colSpan: 'md:col-span-2', rowSpan: 'md:row-span-1' }, // small
]

export default function Gallery() {
  return (
    <section className="bg-ivory py-20 lg:py-section">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="mb-12">
          <motion.p
            className="font-mono text-accent uppercase mb-3"
            style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            The Space & The Craft
          </motion.p>
          <motion.h2
            className="font-display font-semibold text-warm-black leading-none"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Every frame, a flavour.
          </motion.h2>
        </div>

        {/* Bento grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-4 gap-2"
          style={{ gridAutoRows: '220px' }}
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              className={`relative overflow-hidden ${gridConfig[i].colSpan} ${gridConfig[i].rowSpan}`}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="group relative w-full h-full overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-warm-black/0 group-hover:bg-warm-black/20 transition-colors duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
