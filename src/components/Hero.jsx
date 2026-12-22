'use client'

import { useEffect, useRef } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import { VERNO_DOWNLOADS, VERNO_REPO_URL } from '@/data/verno'
import BrightWaves from './BrightWaves'
import GitHubIcon from './GitHubIcon'

export default function Hero() {
  const imageRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (!imageRef.current) return
        const y = Math.min(window.scrollY, 640)
        imageRef.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section id="top" className="relative pt-[72px]">
      {/* Flanking editorial header row with crisp staggered entrance */}
      <div className="relative z-10 mx-auto max-w-[1360px] px-6 pt-12 pb-6 sm:px-10 sm:pt-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="hero-enter hero-enter-delay-1 max-w-xs text-[14px] leading-relaxed text-[#526A76] lg:col-span-3">
            A lightweight download manager for Windows &amp; macOS built with Go &amp; Wails v2 —
            fast parallel chunks, quiet tray workflow, zero bloat.
          </div>

          <div className="text-center lg:col-span-6">
            <h1 className="hero-enter text-[clamp(2.65rem,6.4vw,4.9rem)] leading-[0.95] font-bold tracking-[-0.045em] text-[#0B1D26]">
              Download files{' '}
              <span
                className="font-normal italic text-[#0284C7]"
                style={{ fontFamily: 'var(--font-instrument-serif), Georgia, serif' }}
              >
                smoothly
              </span>
              <br />
              with{' '}
              <span
                className="font-medium text-[#0D9488]"
                style={{ fontFamily: 'var(--font-pixelify), ui-monospace, monospace' }}
              >
                Verno
              </span>
            </h1>

            <div className="hero-enter hero-enter-delay-2 mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={VERNO_DOWNLOADS.installer.url}
                className="ink-btn h-11 px-5 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                <span>Windows (.exe)</span>
              </a>
              <a
                href={VERNO_DOWNLOADS.macDmg.url}
                className="aqua-btn h-11 px-5 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                <span>macOS (.dmg)</span>
              </a>
              <a
                href={VERNO_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="ghost-btn h-11 px-4 text-sm font-semibold"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <ul className="hero-enter hero-enter-delay-3 hidden space-y-1.5 text-right text-[13px] font-medium text-[#526A76] lg:col-span-3 lg:block">
            <li>Up to 16 parallel chunks</li>
            <li>Atomic pause &amp; resume</li>
            <li>Chrome, Edge &amp; Brave</li>
            <li>Native toast notifications</li>
          </ul>
        </div>
      </div>

      {/* Full-width joyful tropical ocean illustration with subtle scroll parallax (no zoom) */}
      <div className="relative mt-2 w-full overflow-hidden">
        <div className="relative h-[340px] w-full sm:h-[430px] lg:h-[500px]">
          <img
            ref={imageRef}
            src="/hero-ocean.jpg"
            alt="Bright sunlit turquoise ocean waves under a clear sky"
            className="h-full w-full object-cover object-bottom will-change-transform"
          />

          {/* Seamless top fade into crisp white canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/75 to-transparent"
          />

          {/* Floating white release card bottom-right with gentle buoyant bobbing */}
          <div className="animate-bob absolute right-6 bottom-12 z-20 hidden max-w-[270px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(6,36,54,0.22)] backdrop-blur-md sm:right-10 sm:bottom-16 md:block">
            <div className="flex items-center gap-3">
              <img
                src="/verno-icon.png"
                alt="Verno app icon"
                className="animate-sway h-11 w-11 rounded-xl shadow-[0_4px_12px_rgba(13,148,136,0.24)]"
              />
              <div>
                <div className="text-[14px] font-bold tracking-[-0.01em] text-[#0B1D26]">
                  Verno {VERNO_DOWNLOADS.version}
                </div>
                <div className="text-[12px] text-[#526A76]">
                  Windows &amp; macOS Universal
                </div>
              </div>
            </div>
            <div className="mt-3.5 flex items-center justify-between border-t border-[#E8F0F3] pt-3">
              <a
                href={VERNO_DOWNLOADS.macDmg.url}
                className="font-mono text-[11px] font-medium text-[#0284C7] hover:text-[#0B2D3E]"
              >
                macOS .dmg
              </a>
              <a
                href={VERNO_DOWNLOADS.installer.url}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0D9488] transition-colors hover:text-[#0B1D26]"
              >
                <span>Win Setup</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Animated sunlit wave transition straight back to white canvas */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
            <BrightWaves
              backColor="rgba(255, 255, 255, 0.34)"
              midColor="rgba(255, 255, 255, 0.58)"
              frontColor="#ffffff"
              heightClass="h-14 sm:h-20"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
