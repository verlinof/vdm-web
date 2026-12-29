import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ChunkSimulator from '@/components/ChunkSimulator'
import Features from '@/components/Features'
import InterceptFlow from '@/components/InterceptFlow'
import InstallGuide from '@/components/InstallGuide'
import SetupAndReleases from '@/components/SetupAndReleases'
import Footer from '@/components/Footer'

import { VERNO_AUTHOR_URL, VERNO_DOWNLOADS, VERNO_REPO_URL, VERNO_SITE_URL } from '@/data/verno'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Verno Download Manager',
      alternateName: ['VDM', 'Verno', 'Verno VDM'],
      url: VERNO_SITE_URL,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Verno Download Manager',
      alternateName: ['VDM', 'Verno', 'Verno DM'],
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Windows 10, Windows 11',
      softwareVersion: VERNO_DOWNLOADS.version,
      description:
        'Verno Download Manager (VDM) is a free, open-source Windows download manager built with Go and Wails v2 featuring up to 16 parallel connections, atomic pause/resume persistence, and browser integration for Chrome, Edge, and Brave.',
      url: VERNO_SITE_URL,
      downloadUrl: VERNO_DOWNLOADS.installer.url,
      fileSize: VERNO_DOWNLOADS.installer.size,
      keywords: 'Verno, VDM, Verno Download Manager, Windows download manager, IDM alternative',
      isAccessibleForFree: true,
      author: {
        '@type': 'Person',
        name: 'verlinof',
        url: VERNO_AUTHOR_URL,
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      sameAs: [VERNO_REPO_URL],
    },
  ],
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white text-[#0B1D26]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Persistent architectural 4-column hairline grid (inspired by devrangga.dev) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 mx-auto hidden max-w-[1360px] px-6 sm:px-10 lg:block"
      >
        <div className="grid h-full grid-cols-4 border-x border-[#EDF2F4]">
          <div className="border-r border-[#EDF2F4]" />
          <div className="border-r border-[#EDF2F4]" />
          <div className="border-r border-[#EDF2F4]" />
          <div />
        </div>
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <ChunkSimulator />
        <Features />
        <InterceptFlow />
        <InstallGuide />
        <SetupAndReleases />
      </main>

      <Footer />
    </div>
  )
}
