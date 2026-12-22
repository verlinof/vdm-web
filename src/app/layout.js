import {
  Instrument_Serif,
  JetBrains_Mono,
  Pixelify_Sans,
  Plus_Jakarta_Sans,
} from 'next/font/google'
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
  title: 'Verno Download Manager — Fast, Quiet, Native',
  description:
    'A lightweight Windows desktop download manager built with Go and Wails v2, featuring up to 16 parallel connections, atomic pause/resume persistence, and private browser integration.',
  icons: {
    icon: '/verno-icon.png',
    apple: '/verno-icon.png',
  },
  openGraph: {
    title: 'Verno Download Manager',
    description:
      'Go + Wails v2 desktop download manager with multi-connection chunks, pause/resume persistence, and Chrome, Edge, and Brave support.',
    url: 'https://github.com/verlinof/verno-download-manager',
    siteName: 'Verno Download Manager',
    type: 'website',
  },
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
