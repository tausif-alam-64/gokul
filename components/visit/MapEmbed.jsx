'use client'

import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import { restaurant } from '@/lib/data'

export default function MapEmbed() {
  // No API key needed for this basic embed method.
  // For a richer, styled embed, swap this for the official Maps Embed API
  // (requires an API key): https://developers.google.com/maps/documentation/embed/get-started
  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(restaurant.mapEmbedQuery)}&output=embed`

  return (
    <section className="bg-ivory px-6 lg:px-12 py-12">
      <motion.div
        className="max-w-[1280px] mx-auto"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="relative w-full h-[380px] md:h-[460px] border border-divider overflow-hidden">
          <iframe
            src={embedSrc}
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(8%) contrast(1.02)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Gokul Sweets location map"
          />
        </div>

        <a
          href={restaurant.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-body text-xs uppercase text-text-muted hover:text-accent transition-colors mt-4"
          style={{ letterSpacing: '0.15em' }}
        >
          Open in Google Maps
          <ExternalLink size={12} />
        </a>
      </motion.div>
    </section>
  )
}
