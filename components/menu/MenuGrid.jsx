'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { menuCategories, menuItems } from '@/lib/data'

// ── Category Icons ──────────────────────────────────────────────

function IconGrid() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1" y="1" width="6" height="6" rx="1" />
      <rect x="11" y="1" width="6" height="6" rx="1" />
      <rect x="1" y="11" width="6" height="6" rx="1" />
      <rect x="11" y="11" width="6" height="6" rx="1" />
    </svg>
  )
}

function IconSweet() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 2 C9 2 4 5 4 9.5 A5 5 0 0 0 14 9.5 C14 5 9 2 9 2Z" />
      <path d="M9 9 L9 16" />
      <path d="M6.5 13 L11.5 13" />
    </svg>
  )
}

function IconBowl() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 8 Q2 14 9 14 Q16 14 16 8Z" />
      <line x1="1" y1="8" x2="17" y2="8" />
      <path d="M5 5 Q7 3 9 5" />
      <path d="M9 5 Q11 3 13 5" />
    </svg>
  )
}

function IconSnack() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="4" width="10" height="10" rx="2" />
      <path d="M4 7 L14 7" />
      <path d="M4 11 L14 11" />
      <path d="M7 4 L7 14" />
      <path d="M11 4 L11 14" />
    </svg>
  )
}

function IconDrink() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 2 L13 2 L11 14 L7 14 Z" />
      <line x1="4" y1="6" x2="14" y2="6" />
    </svg>
  )
}

const iconMap = {
  grid:  <IconGrid />,
  sweet: <IconSweet />,
  bowl:  <IconBowl />,
  snack: <IconSnack />,
  drink: <IconDrink />,
}

// ── Veg Indicator ───────────────────────────────────────────────

function VegDot() {
  return (
    <div className="flex-shrink-0 w-4 h-4 rounded-sm border-2 border-green-600 flex items-center justify-center">
      <div className="w-2 h-2 rounded-full bg-green-600" />
    </div>
  )
}

// ── Single Menu Item Row ─────────────────────────────────────────

function MenuItem({ item, index }) {
  const isEven = index % 2 === 0

  return (
    <motion.div
      className={`flex flex-col md:flex-row ${isEven ? '' : 'md:flex-row-reverse'} gap-0 border-b border-divider`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Image */}
      <div
        className={`relative w-full md:w-[42%] overflow-hidden flex-shrink-0`}
        style={{ minHeight: '260px', maxHeight: '320px' }}
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 42vw"
        />
        {/* Subtle warm tint */}
        <div className="absolute inset-0 bg-warm-black/10 pointer-events-none" />
      </div>

      {/* Content */}
      <div
        className={`flex flex-col justify-center px-8 md:px-12 py-10 flex-1 bg-ivory ${
          isEven ? 'md:items-start' : 'md:items-start'
        }`}
      >
        {/* Category + veg row */}
        <div className="flex items-center gap-3 mb-3">
          <VegDot />
          <p
            className="font-mono text-accent uppercase"
            style={{ fontSize: '0.6rem', letterSpacing: '0.35em' }}
          >
            {menuCategories.find((c) => c.id === item.category)?.label ?? item.category}
          </p>
        </div>

        {/* Name */}
        <h3
          className="font-display font-semibold text-warm-black leading-tight mb-4"
          style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}
        >
          {item.name}
        </h3>

        {/* Description */}
        <p className="font-body font-light text-text-muted text-sm leading-relaxed mb-5 max-w-sm">
          {item.description}
        </p>

        {/* Divider */}
        <div className="w-12 h-px bg-divider mb-5" />

        {/* Price row */}
        <div className="flex items-baseline gap-2">
          <span className="font-display font-medium text-accent" style={{ fontSize: '1.4rem' }}>
            {item.price}
          </span>
          <span className="font-mono text-text-muted text-xs uppercase" style={{ letterSpacing: '0.2em' }}>
            {item.priceNote}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

// ── Main MenuGrid Component ──────────────────────────────────────

export default function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredItems =
    activeCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory)

  return (
    <div className="bg-ivory">
      {/* Category tabs */}
      <div className="sticky top-0 z-30 bg-ivory/95 backdrop-blur-sm border-b border-divider">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-4">
            {menuCategories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-250 font-body text-xs uppercase"
                  style={{
                    letterSpacing: '0.15em',
                    backgroundColor: isActive ? '#1A1510' : 'transparent',
                    color: isActive ? '#F5F0E8' : '#6B5E52',
                    border: isActive ? '1px solid #1A1510' : '1px solid #D4C4B0',
                  }}
                >
                  <span
                    style={{
                      color: isActive ? '#D4956A' : '#C07A45',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {iconMap[cat.icon]}
                  </span>
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Items */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="max-w-[1280px] mx-auto"
        >
          {filteredItems.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-display italic text-text-muted text-2xl">Nothing here yet.</p>
            </div>
          ) : (
            filteredItems.map((item, i) => (
              <MenuItem key={item.id} item={item} index={i} />
            ))
          )}
        </motion.div>
      </AnimatePresence>

      {/* Bottom note */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-12 text-center border-t border-divider">
        <p className="font-display italic text-text-muted text-lg">
          All items are freshly made. Some may not be available on all days.
        </p>
        <p className="font-mono text-text-muted text-xs mt-3 uppercase" style={{ letterSpacing: '0.3em' }}>
          Prices inclusive of all taxes.
        </p>
      </div>
    </div>
  )
}
