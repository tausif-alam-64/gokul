import Navbar from '@/components/Navbar'
import BulkOrdersHero from '@/components/bulk-orders/BulkOrdersHero'
import OccasionGrid from '@/components/bulk-orders/OccasionGrid'
import GiftPackages from '@/components/bulk-orders/GiftPackages'
import HowItWorks from '@/components/bulk-orders/HowItWorks'
import Reservations from '@/components/Reservations'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Bulk & Festival Orders — Gokul Sweets Padrauna',
  description:
    'Festival gifting, wedding sweets, corporate gifting boxes, and puja sweets — bulk orders from Gokul Sweets, Padrauna. Message us on WhatsApp to get started.',
}

export default function BulkOrdersPage() {
  return (
    <>
      <Navbar />
      <main>
        <BulkOrdersHero />
        <OccasionGrid />
        <GiftPackages />
        <HowItWorks />
        <Reservations
          overline="Ready When You Are"
          heading="Let's Plan Your Order."
          subtext="Tell us the occasion, the headcount, and the date — we'll take it from there."
          whatsappMessage="Hi, I'd like to place a bulk/festival order with Gokul Sweets. Could you help me get started?"
          showDetailsRow={false}
        />
      </main>
      <Footer />
    </>
  )
}
