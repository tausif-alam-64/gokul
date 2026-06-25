'use client'

import { motion } from 'motion/react'
import { Clock, MapPin, Phone } from 'lucide-react'
import { restaurant } from '@/lib/data'

function DetailColumn({ icon: Icon, label, children, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Icon size={20} className="text-accent mb-4" strokeWidth={1.5} />
      <p
        className="font-mono text-text-muted uppercase mb-3"
        style={{ fontSize: '0.65rem', letterSpacing: '0.3em' }}
      >
        {label}
      </p>
      {children}
    </motion.div>
  )
}

export default function VisitDetails() {
  return (
    <section className="bg-ivory py-16 lg:py-section px-6 lg:px-12 border-t border-divider">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">

        <DetailColumn icon={Clock} label="Hours" delay={0}>
          <p className="font-display text-warm-black mb-1" style={{ fontSize: '1.1rem' }}>
            Mon – Fri: {restaurant.hours.weekdays}
          </p>
          <p className="font-display text-warm-black mb-3" style={{ fontSize: '1.1rem' }}>
            Sat – Sun: {restaurant.hours.weekends}
          </p>
          <p className="font-body font-light text-text-muted text-xs leading-relaxed">
            {restaurant.hours.festivalNote}
          </p>
        </DetailColumn>

        <DetailColumn icon={MapPin} label="Address" delay={0.1}>
          <p className="font-display text-warm-black leading-snug mb-3" style={{ fontSize: '1.1rem' }}>
            {restaurant.address}
          </p>
          <a
            href={restaurant.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body font-light text-accent text-xs uppercase hover:text-accent-light transition-colors"
            style={{ letterSpacing: '0.1em' }}
          >
            Get Directions →
          </a>
        </DetailColumn>

        <DetailColumn icon={Phone} label="Contact" delay={0.2}>
          <a
            href={`tel:${restaurant.phone}`}
            className="font-display text-warm-black hover:text-accent transition-colors block mb-3"
            style={{ fontSize: '1.1rem' }}
          >
            {restaurant.phone}
          </a>
          <p className="font-body font-light text-text-muted text-xs leading-relaxed">
            Best reached by phone for quick questions, or WhatsApp for bulk and festival orders.
          </p>
        </DetailColumn>

      </div>
    </section>
  )
}
