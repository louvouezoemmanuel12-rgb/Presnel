import type { Metadata, Viewport } from 'next'
import { Inter, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })

export const metadata: Metadata = {
  title: 'ProxiMatch - Le service local qui vous trouve le meilleur, en un instant.',
  description:
    'Avec ProxiMatch, finis les heures passées à chercher un prestataire local. Notre IA analyse votre besoin, votre localisation et les avis fiables pour vous recommander le service idéal.',
  generator: 'v0.app',
  openGraph: {
    title: 'ProxiMatch - Le service local qui vous trouve le meilleur, en un instant.',
    description:
      'Notre IA analyse votre besoin, votre localisation et les avis fiables pour vous recommander le service ideal.',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630 }],
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProxiMatch - Trouvez le meilleur service local',
    description:
      'Notre IA analyse votre besoin, votre localisation et les avis fiables pour vous recommander le service ideal.',
    images: ['/images/og-image.jpg'],
  },
  icons: {
    icon: '/images/favicon.jpg',
    apple: '/images/favicon.jpg',
  },
}

export const viewport: Viewport = {
  themeColor: '#1E90FF',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
