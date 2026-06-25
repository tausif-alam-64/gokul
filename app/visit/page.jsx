import Navbar from '@/components/Navbar'
import VisitHero from '@/components/visit/VisitHero'
import MapEmbed from '@/components/visit/MapEmbed'
import VisitDetails from '@/components/visit/VisitDetails'
import Reservations from '@/components/Reservations'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Visit Us — Gokul Sweets Padrauna',
  description:
    'Gokul Sweets is located at Subhash Chowk, Tulsi Nagar, Padrauna — directly in front of Hotel Shyam Inn. Open daily from 7:45 AM.',
}

export default function VisitPage() {
  return (
    <>
      <Navbar />
      <main>
        <VisitHero />
        <MapEmbed />
        <VisitDetails />
        <Reservations showDetailsRow={false} />
      </main>
      <Footer />
    </>
  )
}
