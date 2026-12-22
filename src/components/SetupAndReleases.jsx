'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Package } from 'lucide-react'
import {
  RELEASES,
  VERNO_DOWNLOADS,
  VERNO_RELEASES_URL,
} from '@/data/verno'
import BrightWaves from './BrightWaves'
import Reveal from './Reveal'

function CopyButton({ value, label = 'Copy' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="pressable inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#D5E3E8] bg-white px-2.5 py-1 text-[12px] font-medium text-[#2C4653] hover:border-[#9EC1CD]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#0D9488]" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  )
}

export default function SetupAndReleases() {
  const [platform, setPlatform] = useState('windows')

  const primaryAsset = platform === 'windows' ? VERNO_DOWNLOADS.installer : VERNO_DOWNLOADS.macDmg
  const secondaryAsset = platform === 'windows' ? VERNO_DOWNLOADS.portable : VERNO_DOWNLOADS.macZip

  return (
    <>
      {/* Minimal release changelog */}
      <section className="relative bg-white pb-16 sm:pb-20">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
          <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#0B2D3E] sm:text-3xl">
              Recent releases
            </h2>
            <a
              href={VERNO_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0D9488] transition-colors hover:text-[#0284C7]"
            >
              <span>Full changelog on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Reveal>

          <Reveal delay={70} y={16} className="mt-6 divide-y divide-[#E6EEF1] border-t border-b border-[#E6EEF1]">
            {RELEASES.map((release) => (
              <div
                key={release.version}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12"
              >
                <div className="md:col-span-3">
                  <span
                    className="text-[18px] font-medium text-[#0D9488]"
                    style={{ fontFamily: 'var(--font-pixelify), ui-monospace, monospace' }}
                  >
                    {release.version}
                  </span>
                  <div className="mt-1 text-[12px] text-[#647D89]">{release.date}</div>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-[16px] font-bold text-[#0B2D3E]">
                    {release.title}
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[14px] leading-relaxed text-[#526A76]">
                    {release.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Bright sunny downloads island */}
      <section id="releases" className="px-3 pb-10 sm:px-6">
        <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[26px] border border-[#C6E6EE] bg-gradient-to-br from-[#DDF3FA] via-[#EAF8FB] to-[#FDF5E4] text-[#0B2D3E] sm:rounded-[32px]">
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-6 py-14 sm:px-10 sm:py-20 lg:grid-cols-12">
            <Reveal direction="left" y={18} className="lg:col-span-5">
              <h2 className="text-[clamp(3rem,8vw,6.2rem)] leading-[0.88] font-bold tracking-[-0.05em] text-[#0B2D3E]">
                Get{' '}
                <span
                  className="font-normal italic text-[#0284C7]"
                  style={{ fontFamily: 'var(--font-instrument-serif), Georgia, serif' }}
                >
                  Verno.
                </span>
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#456777]">
                Latest release {VERNO_DOWNLOADS.version} ({VERNO_DOWNLOADS.publishedAt}).
                Available for Windows and macOS Universal (Apple Silicon &amp; Intel).
              </p>

              <div
                role="tablist"
                aria-label="Download platform"
                className="mt-6 inline-flex rounded-[10px] border border-[#C3E1EB] bg-white/85 p-1 backdrop-blur-sm"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={platform === 'windows'}
                  onClick={() => setPlatform('windows')}
                  className={`pressable rounded-[7px] px-4 py-1.5 text-[13px] font-semibold ${
                    platform === 'windows'
                      ? 'bg-[#0284C7] text-white shadow-[0_4px_12px_-4px_rgba(2,132,199,0.6)]'
                      : 'text-[#456777] hover:text-[#0B2D3E]'
                  }`}
                >
                  Windows
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={platform === 'macos'}
                  onClick={() => setPlatform('macos')}
                  className={`pressable rounded-[7px] px-4 py-1.5 text-[13px] font-semibold ${
                    platform === 'macos'
                      ? 'bg-[#0D9488] text-white shadow-[0_4px_12px_-4px_rgba(13,148,136,0.6)]'
                      : 'text-[#456777] hover:text-[#0B2D3E]'
                  }`}
                >
                  macOS
                </button>
              </div>

              <div>
                <a
                  href={VERNO_RELEASES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0D9488] transition-colors hover:text-[#0284C7]"
                >
                  <span>See all releases on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={80} scale={0.98} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="animate-bob flex flex-col justify-between rounded-2xl border border-white/90 bg-white/95 p-6 text-[#0B2D3E] shadow-[0_16px_38px_-20px_rgba(2,132,199,0.28)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F7F5] text-[#0D9488]">
                      <Download className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-[#E6F7F5] px-2.5 py-1 text-[11px] font-semibold text-[#0F766E]">
                      Recommended · {primaryAsset.size}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold">{primaryAsset.label}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#526A76]">
                    {primaryAsset.notes}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-[#D8EBF0] bg-[#F3FAFC] px-3 py-2">
                    <span className="truncate font-mono text-[11px] text-[#4A6B7A]">
                      {primaryAsset.sha256}
                    </span>
                    <CopyButton value={primaryAsset.sha256} label="SHA" />
                  </div>
                </div>
                <a
                  href={primaryAsset.url}
                  className="ink-btn mt-6 h-11 w-full text-[13px] font-semibold"
                >
                  <Download className="h-4 w-4" />
                  <span>{platform === 'windows' ? 'Download Setup (.exe)' : 'Download DMG (.dmg)'}</span>
                </a>
              </div>

              <div className="animate-bob-delayed flex flex-col justify-between rounded-2xl border border-[#C6E4ED] bg-white/85 p-6 text-[#0B2D3E] shadow-[0_16px_38px_-20px_rgba(13,148,136,0.24)] backdrop-blur-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F4FC] text-[#0284C7]">
                      <Package className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[12px] text-[#526A76]">
                      {secondaryAsset.size}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold">{secondaryAsset.label}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#526A76]">
                    {secondaryAsset.notes}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-[#D8EBF0] bg-[#F3FAFC] px-3 py-2">
                    <span className="truncate font-mono text-[11px] text-[#4A6B7A]">
                      {secondaryAsset.sha256}
                    </span>
                    <CopyButton value={secondaryAsset.sha256} label="SHA" />
                  </div>
                </div>
                <a
                  href={secondaryAsset.url}
                  className="aqua-btn mt-6 h-11 w-full text-[13px] font-semibold"
                >
                  <Download className="h-4 w-4" />
                  <span>{platform === 'windows' ? 'Download Portable (.zip)' : 'Download macOS (.zip)'}</span>
                </a>
              </div>
            </Reveal>
          </div>

          <BrightWaves
            backColor="rgba(56, 189, 248, 0.16)"
            midColor="rgba(20, 184, 166, 0.14)"
            frontColor="#ffffff"
            heightClass="h-12 sm:h-16"
          />
        </div>
      </section>
    </>
  )
}
