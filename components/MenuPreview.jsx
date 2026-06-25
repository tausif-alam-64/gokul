'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { menuCategories, menuItems } from '@/lib/data'

// Show max 5 items per category in preview
const PREVIEW_LIMIT = 5

function MenuItem({ item }) {
  return (
    <motion.div
      className="group flex items-center gap-4 py-5 border-t cursor-default"
      style={{ borderColor: 'rgba(245,240,232,0.08)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      whileHover={{ backgroundColor: 'rgba(245,240,232,0.04)' }}
    >
      {/* Veg indicator */}
      <div className="flex-shrink-0 w-4 h-4 rounded-sm border border-green-500 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-green-500" />
      </div>

      {/* Name */}
      <p
        className="font-display font-medium text-ivory group-hover:text-accent-light transition-colors duration-200 flex-1"
        style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}
      >
        {item.name}
      </p>

      {/* Description */}
      <p className="hidden md:block font-body font-light text-xs text-ivory/50 italic max-w-[320px] text-center flex-shrink-0">
        {item.description}
      </p>

      {/* Price */}
      <p className="font-mono text-accent-light text-sm text-right ml-auto flex-shrink-0">
        {item.price}
      </p>
    </motion.div>
  )
}

export default function MenuPreview() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredItems =
    activeCategory === 'all'
      ? menuItems.slice(0, PREVIEW_LIMIT)
      : menuItems.filter((item) => item.category === activeCategory).slice(0, PREVIEW_LIMIT)

  return (
    <section className="grain-texture relative bg-warm-black py-24 lg:py-section">
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="mb-10">
          <motion.h2
            className="font-display italic font-bold text-ivory leading-none mb-3"
            style={{ fontSize: 'clamp(3rem, 7vw, 5rem)' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            The Menu
          </motion.h2>
          <motion.p
            className="font-body font-light text-sm"
            style={{ color: 'rgba(245,240,232,0.55)' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            A selection of our most beloved creations
          </motion.p>
        </div>

        {/* Category tabs */}
        <div className="flex items-center gap-8 overflow-x-auto scrollbar-hide pb-2 mb-2">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="flex-shrink-0 font-mono uppercase transition-all duration-200 pb-2 border-b-2"
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                color: activeCategory === cat.id ? '#F5F0E8' : 'rgba(245,240,232,0.45)',
                borderColor: activeCategory === cat.id ? '#C07A45' : 'transparent',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Item list */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {filteredItems.map((item) => (
              <MenuItem key={item.id} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Full menu CTA */}
        <div className="mt-10">
          <Link
            href="/menu"
            className="hover-underline group inline-flex items-center gap-3 font-display italic text-ivory text-xl"
          >
            View Full Menu
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
