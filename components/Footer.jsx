import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { restaurant } from '@/lib/data'
import { footerNavLinks as navLinks } from '@/lib/navigation'
import { InstagramIcon } from '@/components/icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark-black px-6 lg:px-12 pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto">

        {/* Top row — three columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 pb-12 border-b" style={{ borderColor: 'rgba(245,240,232,0.07)' }}>

          {/* Brand */}
          <div>
            <p className="font-display font-medium text-ivory uppercase tracking-widest text-xl mb-2">
              {restaurant.name}
            </p>
            <p className="font-body font-light text-xs mb-1" style={{ color: 'rgba(245,240,232,0.35)' }}>
              {restaurant.nameHindi}
            </p>
            <p className="font-body font-light text-xs leading-relaxed" style={{ color: 'rgba(245,240,232,0.35)', maxWidth: '220px' }}>
              Handmade mithai and chaat from the heart of Padrauna since {restaurant.established}.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="font-mono text-xs uppercase mb-5" style={{ color: 'rgba(245,240,232,0.3)', letterSpacing: '0.3em' }}>
              Navigate
            </p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body font-light text-xs uppercase transition-colors duration-200 hover:text-accent"
                    style={{ color: 'rgba(245,240,232,0.45)', letterSpacing: '0.2em' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-xs uppercase mb-5" style={{ color: 'rgba(245,240,232,0.3)', letterSpacing: '0.3em' }}>
              Find Us
            </p>
            <address className="not-italic">
              <p className="font-body font-light text-xs leading-relaxed mb-4" style={{ color: 'rgba(245,240,232,0.45)', maxWidth: '220px' }}>
                {restaurant.address}
              </p>
              <p className="font-body font-light text-xs mb-1" style={{ color: 'rgba(245,240,232,0.45)' }}>
                {restaurant.hours.weekdays}
              </p>
              <p className="font-body font-light text-xs mb-4" style={{ color: 'rgba(245,240,232,0.35)' }}>
                Weekend: {restaurant.hours.weekends}
              </p>
            </address>
            {/* Social icons */}
            <div className="flex items-center gap-4">
              <a
                href={restaurant.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ivory"
                style={{ color: 'rgba(245,240,232,0.4)' }}
                aria-label="Google Maps"
              >
                <MapPin size={15} />
              </a>
              {restaurant.instagram && (
                <a
                  href={`https://instagram.com/${restaurant.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                  style={{ color: 'rgba(245,240,232,0.4)' }}
                  aria-label="Instagram"
                >
                  <InstagramIcon size={15} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-2">
          <p className="font-body font-light text-xs" style={{ color: 'rgba(245,240,232,0.28)', letterSpacing: '0.05em' }}>
            © {year} {restaurant.name}. All rights reserved.
          </p>
          <p className="font-body font-light text-xs" style={{ color: 'rgba(245,240,232,0.28)', letterSpacing: '0.05em' }}>
            Crafted with care in {restaurant.city}
          </p>
        </div>
      </div>
    </footer>
  )
}
