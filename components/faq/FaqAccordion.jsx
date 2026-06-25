'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus } from 'lucide-react'
import { faqCategories } from '@/lib/data'

function FaqRow({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-divider">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-6 text-left group"
      >
        <span
          className="font-display font-medium text-warm-black group-hover:text-accent transition-colors duration-200"
          style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.3rem)' }}
        >
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex-shrink-0 text-accent"
        >
          <Plus size={18} strokeWidth={1.5} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="font-body font-light text-text-muted text-sm leading-relaxed pb-6 max-w-2xl">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FaqAccordion() {
  // Track open item as "categoryId-index" so items across categories are independent
  const [openKey, setOpenKey] = useState(`${faqCategories[0]?.id}-0`)

  return (
    <section className="bg-ivory py-16 lg:py-section px-6 lg:px-12">
      <div className="max-w-[860px] mx-auto">
        {faqCategories.map((category, catIndex) => (
          <motion.div
            key={category.id}
            className="mb-14 last:mb-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: catIndex * 0.05 }}
          >
            <p
              className="font-mono text-accent uppercase mb-2"
              style={{ fontSize: '0.65rem', letterSpacing: '0.35em' }}
            >
              {category.label}
            </p>
            <div>
              {category.faqs.map((item, i) => {
                const key = `${category.id}-${i}`
                return (
                  <FaqRow
                    key={key}
                    item={item}
                    isOpen={openKey === key}
                    onToggle={() => setOpenKey(openKey === key ? null : key)}
                  />
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
