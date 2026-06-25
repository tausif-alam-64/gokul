'use client'

import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import { testimonials, testimonialsSection, googleRating } from '@/lib/data'

function StarRow({ count = 5, size = 12 }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={size} className="fill-accent text-accent" />
      ))}
    </div>
  )
}

function Avatar({ name }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0">
      <span className="font-mono text-accent text-xs font-medium">{initials}</span>
    </div>
  )
}

function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      className="flex-shrink-0 w-[85vw] sm:w-[420px] lg:w-auto bg-ivory border border-divider p-8 flex flex-col justify-between"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <StarRow count={testimonial.rating || 5} />
      <p
        className="font-display italic font-normal text-warm-black leading-relaxed mt-4 mb-8 flex-1"
        style={{ fontSize: 'clamp(1rem, 1.8vw, 1.15rem)' }}
      >
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-6 border-t border-divider">
        <Avatar name={testimonial.name} />
        <div>
          <p className="font-body font-normal text-warm-black text-sm">{testimonial.name}</p>
          <p className="font-mono text-text-muted uppercase" style={{ fontSize: '0.6rem', letterSpacing: '0.25em' }}>
            {[testimonial.location, testimonial.occasion].filter(Boolean).join(' · ')}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

// Shown when there are no real testimonials yet — honest, warm, not embarrassed.
function GoogleRatingBadge() {
  return (
    <motion.div
      className="flex flex-col sm:flex-row items-start sm:items-center gap-8 bg-dark-black/40 border border-white/10 rounded-sm p-8 sm:p-10"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="flex-shrink-0">
        <p className="font-display font-bold text-ivory leading-none" style={{ fontSize: '3rem' }}>
          {googleRating.rating.toFixed(1)}
        </p>
        <StarRow count={Math.round(googleRating.rating)} size={14} />
        <p className="font-mono text-ivory/40 uppercase mt-2" style={{ fontSize: '0.6rem', letterSpacing: '0.2em' }}>
          on Google
        </p>
      </div>

      <div className="hidden sm:block w-px h-16 bg-white/10" />

      <div className="flex-1">
        <p className="font-display italic text-ivory text-lg leading-relaxed mb-4">
          Padrauna has known us for twenty-five years. The internet is just catching up —
          we have {googleRating.reviewCount} review{googleRating.reviewCount !== 1 ? 's' : ''} so far, and we would love for yours to be the next one.
        </p>
        <a
          href={googleRating.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-body text-xs uppercase px-6 py-3 border border-ivory/30 text-ivory/70 rounded-full hover:border-accent hover:text-accent transition-all duration-300"
          style={{ letterSpacing: '0.2em' }}
        >
          {testimonialsSection.googleReviewCta}
        </a>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const hasRealTestimonials = testimonials.length > 0

  return (
    <section className="grain-texture relative bg-warm-black py-24 lg:py-section overflow-hidden">
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-14">
          <motion.p
            className="font-mono text-accent uppercase mb-3"
            style={{ fontSize: '0.65rem', letterSpacing: '0.4em' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {testimonialsSection.label}
          </motion.p>
          <motion.h2
            className="font-display font-semibold text-ivory leading-tight mb-4"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', maxWidth: '640px', whiteSpace: 'pre-line' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {testimonialsSection.headline}
          </motion.h2>
          <motion.p
            className="font-display italic text-ivory/50"
            style={{ fontSize: '1.05rem' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {testimonialsSection.subtext}
          </motion.p>
        </div>

        {hasRealTestimonials ? (
          <>
            <div className="flex lg:grid lg:grid-cols-3 gap-4 overflow-x-auto scrollbar-hide lg:overflow-visible pb-4 lg:pb-0">
              {testimonials.slice(0, 3).map((t, i) => (
                <TestimonialCard key={t.id} testimonial={t} index={i} />
              ))}
            </div>
            {testimonials.length > 3 && (
              <div className="hidden lg:grid lg:grid-cols-2 gap-4 mt-4" style={{ maxWidth: '66.66%' }}>
                {testimonials.slice(3).map((t, i) => (
                  <TestimonialCard key={t.id} testimonial={t} index={i + 3} />
                ))}
              </div>
            )}
            <motion.div
              className="mt-12 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <p className="font-body font-light text-ivory/50 text-sm max-w-xs">
                Had a good experience? A review helps more Padrauna families find us.
              </p>
              <a
                href={googleRating.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 font-body text-xs uppercase px-6 py-3 border border-ivory/30 text-ivory/60 rounded-full hover:border-accent hover:text-accent transition-all duration-300"
                style={{ letterSpacing: '0.2em' }}
              >
                {testimonialsSection.googleReviewCta}
              </a>
            </motion.div>
          </>
        ) : (
          <GoogleRatingBadge />
        )}
      </div>
    </section>
  )
}
