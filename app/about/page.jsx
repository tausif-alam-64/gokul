import Navbar from '@/components/Navbar'
import AboutHero from '@/components/about/AboutHero'
import FounderNote from '@/components/about/FounderNote'
import Timeline from '@/components/about/Timeline'
import Philosophy from '@/components/about/Philosophy'
import Reservations from '@/components/Reservations'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Our Story — Gokul Sweets Padrauna',
  description:
    'Twenty-five years of Gokul Sweets in Padrauna — the founding story, the timeline, and the values that have not changed since 2025.',
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <FounderNote />
        <Timeline />
        <Philosophy />
        <Reservations />
      </main>
      <Footer />
    </>
  )
}
