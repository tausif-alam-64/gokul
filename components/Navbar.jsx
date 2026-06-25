'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'motion/react'
import { restaurant } from '@/lib/data'
import { mainNavLinks as navLinks } from '@/lib/navigation'
import { DiyaIcon, WhatsAppIcon } from '@/components/icons'

const waQuickText = encodeURIComponent("Hi, I'd like to know more about Gokul Sweets.")

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Close mobile menu on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      {/* ── Main Navbar ───────────────────────────────────────────
          Permanently solid warm-black, on every page including the
          homepage. There is no transparent/scroll-driven state here
          on purpose — a transparent header crossfading to solid means
          text color and background opacity change at the same time,
          which guarantees a low-contrast moment mid-transition. A
          constant dark header never has that problem, and it matches
          the reference look this was redesigned around. */}
      <header className="fixed top-0 left-0 right-0 z-50 grain-texture bg-warm-black border-b border-white/10 px-6 lg:px-12">
        <nav className="relative z-10 max-w-[1280px] mx-auto flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none gap-1.5">
            <DiyaIcon size={18} />
            <span className="font-display font-medium uppercase tracking-widest text-ivory text-sm lg:text-base">
              {restaurant.name}
            </span>
            <span className="font-display text-xs text-ivory/60" style={{ letterSpacing: '0.1em' }}>
              {restaurant.nameHindi}
            </span>
          </Link>

          {/* Desktop links — center. Switches on at `lg`, not `md`: at 768px there
              isn't enough room for the logo + 5 letter-spaced links + the CTA pill
              without crowding or wrapping. Tablets get the icon actions instead. */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-body font-light text-xs uppercase tracking-widest text-ivory transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 bg-accent" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA — points to the highest-intent page; "Visit Us" already lives in the nav links above */}
          <Link
            href="/bulk-orders"
            className="hidden lg:block font-body text-xs uppercase tracking-[0.2em] text-ivory px-5 py-2 rounded-full border border-accent/50 transition-all duration-300 hover:bg-accent hover:border-accent hover:text-ivory"
          >
            Order in Bulk
          </Link>

          {/* Mobile/tablet right-side actions — visible below `lg` */}
          <div className="flex items-center gap-6 lg:hidden">
            {/* Quick WhatsApp contact — the reference's "Search" slot didn't fit
                a no-cart, no-catalog site, so this replaces it with something
                that's actually useful here: a one-tap way to reach the shop. */}
            <a
              href={`https://wa.me/${restaurant.whatsapp}?text=${waQuickText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 text-ivory hover:text-accent-light transition-colors duration-300"
            >
              <WhatsAppIcon size={18} />
              <span className="font-mono uppercase" style={{ fontSize: '0.55rem', letterSpacing: '0.15em' }}>
                Chat
              </span>
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              className="flex flex-col items-center gap-1.5 text-ivory hover:text-accent-light transition-colors duration-300"
              aria-label="Open menu"
            >
              <span className="flex flex-col justify-center gap-[5px] w-[22px] h-[14px]">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="block w-full h-[1.5px] bg-current" />
                ))}
              </span>
              <span className="font-mono uppercase" style={{ fontSize: '0.55rem', letterSpacing: '0.15em' }}>
                Menu
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Full-Screen Overlay ────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[9990] grain-texture bg-warm-black flex flex-col justify-between px-8 pt-24 pb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Close button */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6 text-ivory/60 hover:text-ivory transition-colors"
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <line x1="1" y1="1" x2="19" y2="19" stroke="currentColor" strokeWidth="1.5" />
                <line x1="19" y1="1" x2="1" y2="19" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>

            {/* Nav links */}
            <ul className="flex flex-col gap-2 relative z-10">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display italic font-bold text-ivory text-5xl hover:text-accent transition-colors duration-300 block py-2"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Bottom info */}
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <p className="font-mono text-ivory/40 text-xs uppercase tracking-widest mb-3">
                {restaurant.addressShort}
              </p>
              <p className="font-mono text-ivory/40 text-xs uppercase tracking-widest">
                {restaurant.hours.weekdays}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
