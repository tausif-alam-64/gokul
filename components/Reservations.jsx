'use client'

import { motion } from 'motion/react'
import { MapPin, Clock, Phone } from 'lucide-react'
import { restaurant } from '@/lib/data'
import { WhatsAppIcon } from '@/components/icons'

export default function Reservations({
  overline = 'Join Us',
  heading = 'A Table Awaits.',
  subtext = "Drop us a message on WhatsApp or call us directly — we'll take care of the rest. Walk-ins always welcome.",
  whatsappMessage = "Hi, I'd like to visit Gokul Sweets. Could you please share your current timings?",
  showDetailsRow = true,
}) {
  const waText = encodeURIComponent(whatsappMessage)

  return (
    <section
      id="reserve"
      className="grain-texture relative bg-warm-black py-32 lg:py-[160px] px-6"
    >
      <motion.div
        className="relative z-10 max-w-xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {/* Overline */}
        <p
          className="font-mono text-accent-light uppercase mb-4"
          style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
        >
          {overline}
        </p>

        {/* Heading */}
        <h2
          className="font-display italic font-bold text-ivory leading-none mb-6"
          style={{ fontSize: 'clamp(3rem, 7vw, 5rem)' }}
        >
          {heading}
        </h2>

        {/* Subtext */}
        <p
          className="font-body font-light text-sm leading-relaxed mx-auto mb-14"
          style={{ color: 'rgba(245,240,232,0.6)', maxWidth: '420px' }}
        >
          {subtext}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          {/* WhatsApp — primary */}
          <a
            href={`https://wa.me/${restaurant.whatsapp}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] text-white font-body text-sm transition-all duration-300 hover:brightness-110 hover:scale-[1.02]"
            style={{ letterSpacing: '0.05em' }}
          >
            <WhatsAppIcon size={18} />
            Message on WhatsApp
          </a>

          {/* Call — secondary */}
          <a
            href={`tel:${restaurant.phone}`}
            className="flex items-center gap-3 px-8 py-4 rounded-full border font-body font-light text-sm text-ivory transition-all duration-300 hover:border-ivory"
            style={{
              borderColor: 'rgba(245,240,232,0.35)',
              letterSpacing: '0.05em',
            }}
          >
            <Phone size={16} />
            Call Us
          </a>
        </div>

        {/* Details row — hidden when the page already shows this elsewhere (e.g. /visit) */}
        {showDetailsRow && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 mt-16">
            <div className="flex items-center gap-2 font-body font-light text-xs" style={{ color: 'rgba(245,240,232,0.45)' }}>
              <Clock size={13} />
              <span>{restaurant.hours.weekdays}</span>
            </div>
            <span className="hidden sm:block text-accent-light text-xs">·</span>
            <div className="flex items-center gap-2 font-body font-light text-xs" style={{ color: 'rgba(245,240,232,0.45)' }}>
              <MapPin size={13} />
              <a
                href={restaurant.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ivory/70 transition-colors"
              >
                {restaurant.addressShort}
              </a>
            </div>
            <span className="hidden sm:block text-accent-light text-xs">·</span>
            <div className="flex items-center gap-2 font-body font-light text-xs" style={{ color: 'rgba(245,240,232,0.45)' }}>
              <Phone size={13} />
              <a href={`tel:${restaurant.phone}`} className="hover:text-ivory/70 transition-colors">
                {restaurant.phone}
              </a>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  )
}
