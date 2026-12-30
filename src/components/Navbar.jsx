'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { VERNO_DOWNLOADS, VERNO_RELEASES_URL } from '@/data/verno'

const NAV_LINKS = [
  { href: '#engine', label: 'Engine' },
  { href: '#features', label: 'Features' },
  { href: '#browser', label: 'Browser' },
  { href: '#setup', label: 'Install' },
  { href: '#releases', label: 'Downloads' },
]

export default function Navbar({ release = VERNO_DOWNLOADS }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const latestUrl = release.releaseUrl || VERNO_RELEASES_URL

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        scrolled
          ? 'border-b border-[#E6EEF1] bg-white/88 backdrop-blur-md'
          : 'border-b border-transparent bg-white/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between px-6 sm:px-10">
        <a
          href="#top"
          className="pressable flex items-center gap-2.5 text-[#0B1D26]"
        >
          <img
            src="/verno-icon.png"
            alt="Verno Download Manager"
            className="h-7 w-7 rounded-[8px] shadow-[0_2px_8px_rgba(13,148,136,0.22)]"
          />
          <span className="text-[15px] font-bold tracking-[-0.02em]">
            verno<span className="font-normal text-[#526A76]">.app</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[#526A76] transition-colors duration-150 hover:text-[#0B1D26]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={latestUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#3D5663] transition-colors hover:text-[#0B1D26]"
          >
            <span className="relative flex h-2 w-2">
              <span className="status-dot-ring absolute inline-flex h-full w-full rounded-full bg-[#FF6B4A]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6B4A]" />
            </span>
            <span>{release.version} live</span>
          </a>

          <a
            href={release.installer.url}
            className="ink-btn h-[38px] px-4 text-[13px] font-semibold"
          >
            <span>Download</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="pressable inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D9E5EA] bg-white text-[#0B1D26] md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E6EEF1] bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-sm font-medium text-[#364F5C]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={release.installer.url}
              onClick={() => setMenuOpen(false)}
              className="ink-btn mt-2 h-11 w-full text-sm font-semibold"
            >
              <span>Download {release.version}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
