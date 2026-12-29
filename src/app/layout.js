import {
  Instrument_Serif,
  JetBrains_Mono,
  Pixelify_Sans,
  Plus_Jakarta_Sans,
} from 'next/font/google'
import { VERNO_SITE_URL } from '@/data/verno'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
  weight: ['400'],
  style: ['normal', 'italic'],
})

const pixelify = Pixelify_Sans({
  subsets: ['latin'],
  variable: '--font-pixelify',
  display: 'swap',
  weight: ['400', '500', '600'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500'],
})

export const metadata = {
  metadataBase: new URL(VERNO_SITE_URL),
  title: {
    default: 'Verno Download Manager (VDM) — Fast Windows Download Manager',
    template: '%s | Verno Download Manager (VDM)',
  },
  description:
    'Download Verno Download Manager (VDM) — a free, open-source Windows 10 & 11 download manager built with Go and Wails v2. Up to 16 parallel chunks, atomic pause/resume, and Chrome, Edge & Brave integration.',
  keywords: [
    'Verno',
    'VDM',
    'Verno Download Manager',
    'Verno VDM',
    'VDM download manager',
    'Verno Windows',
    'Windows download manager',
    'free download manager',
    'IDM alternative',
    'open source download manager',
    'multi-thread download manager',
    'Go Wails download manager',
    'Chrome Edge Brave download extension',
  ],
  authors: [{ name: 'verlinof', url: 'https://github.com/verlinof' }],
  creator: 'verlinof',
  applicationName: 'Verno Download Manager',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Verno Download Manager (VDM) — Fast, Quiet, Native',
    description:
      'Verno (VDM) is a free, lightweight Windows download manager with up to 16 parallel chunks, atomic pause/resume, and Chrome, Edge & Brave integration.',
    url: VERNO_SITE_URL,
    siteName: 'Verno Download Manager (VDM)',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/hero-ocean.png',
        alt: 'Verno Download Manager (VDM)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Verno Download Manager (VDM) — Fast, Quiet, Native',
    description:
      'Verno (VDM) — free Windows download manager with 16 parallel chunks, atomic pause/resume, and Chrome, Edge & Brave support.',
    images: ['/hero-ocean.png'],
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${pixelify.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans bg-white text-[#0B1D26] antialiased selection:bg-[#14B8A6]/20 selection:text-[#0B1D26]">
        {children}
      </body>
    </html>
  )
}
