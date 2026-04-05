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
    default: 'Cary Carpentry & Building | Premium Craftsmanship, South West England',
    template: '%s | Cary Carpentry & Building',
  },
  description:
    'Cary Carpentry & Building delivers exceptional carpentry, extensions, and bespoke building projects across South West England. Precision craftsmanship, honest work.',
  keywords: [
    'carpentry',
    'building contractor',
    'extensions',
    'bespoke joinery',
    'South West England',
    'Somerset',
    'home renovation',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'Cary Carpentry & Building',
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
