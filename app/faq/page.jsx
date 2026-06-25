import Navbar from '@/components/Navbar'
import FaqHero from '@/components/faq/FaqHero'
import FaqAccordion from '@/components/faq/FaqAccordion'
import Reservations from '@/components/Reservations'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { getFaqSchema } from '@/lib/schema'

export const metadata = {
  title: 'FAQs — Gokul Sweets Padrauna',
  description:
    'Common questions about Gokul Sweets — ordering, bulk and festival orders, ingredients, shelf life, and visiting the shop in Padrauna.',
}

export default function FaqPage() {
  return (
    <>
      <JsonLd data={getFaqSchema()} />
      <Navbar />
      <main>
        <FaqHero />
        <FaqAccordion />
        <Reservations
          overline="Still Wondering?"
          heading="Ask Us Directly."
          subtext="If your question isn't above, one message gets you a real answer — not a bot."
          whatsappMessage="Hi, I have a question about Gokul Sweets that wasn't in your FAQ."
          showDetailsRow={false}
        />
      </main>
      <Footer />
    </>
  )
}
