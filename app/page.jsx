'use client'

import { useState } from 'react'
import Loader from '@/components/Loader'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import OpeningStatement from '@/components/OpeningStatement'
import SignatureDishes from '@/components/SignatureDishes'
import Story from '@/components/Story'
import MenuPreview from '@/components/MenuPreview'
import Gallery from '@/components/Gallery'
import Testimonials from '@/components/Testimonials'
import Reservations from '@/components/Reservations'
import Footer from '@/components/Footer'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <>
      <Loader onComplete={() => setIsLoaded(true)} />
      <Navbar />
      <main>
        <Hero isLoaded={isLoaded} />
        <OpeningStatement />
        <SignatureDishes />
        <Story />
        <MenuPreview />
        <Gallery />
        <Testimonials />
        <Reservations />
      </main>
      <Footer />
    </>
  )
}
