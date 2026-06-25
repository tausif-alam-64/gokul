import Navbar from '@/components/Navbar'
import MenuHero from '@/components/menu/MenuHero'
import MenuGrid from '@/components/menu/MenuGrid'
import Reservations from '@/components/Reservations'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { getMenuSchema } from '@/lib/schema'

export const metadata = {
  title: 'Menu — Gokul Sweets Padrauna | Mithai & Tikki Chaat',
  description:
    'Browse the full Gokul Sweets menu — Gulab Jamun, Kaju Katli, Aloo Tikki Chaat, Jalebi, Lassi and more. Handmade daily in Padrauna, UP.',
}

export default function MenuPage() {
  return (
    <>
      <JsonLd data={getMenuSchema()} />
      <Navbar />
      <main>
        <MenuHero />
        <MenuGrid />
        <Reservations />
      </main>
      <Footer />
    </>
  )
}
