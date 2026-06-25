import { Cormorant_Garamond, DM_Sans, DM_Mono } from 'next/font/google'
import './globals.css'
import CustomCursor from '@/components/CustomCursor'
import JsonLd from '@/components/JsonLd'
import { getLocalBusinessSchema } from '@/lib/schema'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display-family',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-body-family',
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono-family',
  display: 'swap',
})

export const metadata = {
  title: 'Gokul Sweets — Padrauna | मिठाई & चाट',
  description:
    'Handmade mithai and tikki chaat from the heart of Padrauna, Uttar Pradesh. Gulab Jamun, Kaju Katli, Aloo Tikki Chaat and more — since 2025.',
  keywords: 'Gokul Sweets, Padrauna, sweets, mithai, chaat, tikki, gulab jamun, kaju katli',
  openGraph: {
    title: 'Gokul Sweets — Padrauna',
    description: 'Where every mithai holds a memory.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="bg-ivory font-body overflow-x-hidden">
        <JsonLd data={getLocalBusinessSchema()} />
        
        {children}
      </body>
    </html>
  )
}
