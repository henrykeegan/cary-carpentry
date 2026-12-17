import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Cary Carpentry and Building | Premium Craftsmanship, Wiltshire & Gloucestershire',
    template: '%s | Cary Carpentry and Building',
  },
  description:
    'Cary Carpentry and Building delivers exceptional carpentry, extensions, and bespoke building projects across Wiltshire and Gloucestershire. Precision craftsmanship, honest work.',
  keywords: [
    'carpentry',
    'building contractor',
    'extensions',
    'bespoke joinery',
    'listed building restoration',
    'Wiltshire',
    'Gloucestershire',
    'Malmesbury',
    'home renovation',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'Cary Carpentry and Building',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <Header />
        <main className="pt-20 lg:pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
