import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ChunkSimulator from '@/components/ChunkSimulator'
import Features from '@/components/Features'
import InterceptFlow from '@/components/InterceptFlow'
import InstallGuide from '@/components/InstallGuide'
import SetupAndReleases from '@/components/SetupAndReleases'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white text-[#0B1D26]">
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
