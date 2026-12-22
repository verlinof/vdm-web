'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Package, Terminal } from 'lucide-react'
import {
  RELEASES,
  SETUP_COMMANDS,
  VERNO_DOWNLOADS,
  VERNO_RELEASES_URL,
} from '@/data/verno'
import { GridNodes, SectionRule } from './SectionRule'
import BrightWaves from './BrightWaves'
import Reveal from './Reveal'

function CopyButton({ value, label = 'Copy', dark = false }) {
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
      className={`pressable inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[12px] font-medium ${
        dark
          ? 'border-white/16 bg-white/8 text-[#DCF4F8] hover:bg-white/14'
          : 'border-[#D5E3E8] bg-white text-[#2C4653] hover:border-[#9EC1CD]'
      }`}
    >
      {copied ? (
        <>
          <Check className={`h-3.5 w-3.5 ${dark ? 'text-[#5CE1CE]' : 'text-[#0D9488]'}`} />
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

function CommandBlock({ label, command }) {
  return (
    <div className="rounded-xl border border-[#DCE8EC] bg-[#F7FBFC] p-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-[12px] font-medium text-[#526A76]">{label}</span>
        <CopyButton value={command} />
      </div>
      <code className="block overflow-x-auto font-mono text-[13px] text-[#0B1D26]">
        {command}
      </code>
    </div>
  )
}

export default function SetupAndReleases() {
  const [tab, setTab] = useState('user')

  return (
    <>
      {/* Setup section on crisp white grid */}
      <section id="setup" className="relative bg-white pb-16 sm:pb-24">
        <SectionRule index="05/05" label="Setup & changelog" />
        <GridNodes />

        <div className="mx-auto max-w-[1360px] px-6 pt-10 sm:px-10 sm:pt-14">
          <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[0.95] font-bold tracking-[-0.045em] text-[#0B1D26]">
                Quick setup
              </h2>
              <p className="mt-3 max-w-lg text-[15px] text-[#526A76]">
                Install the Windows package in seconds or compile Verno from source.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Setup mode"
              className="inline-flex w-fit rounded-[10px] border border-[#DCE8EC] bg-[#F5FAFC] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'user'}
                onClick={() => setTab('user')}
                className={`pressable rounded-[7px] px-4 py-1.5 text-[13px] font-semibold ${
                  tab === 'user'
                    ? 'bg-[#0284C7] text-white shadow-[0_4px_12px_-4px_rgba(2,132,199,0.6)]'
                    : 'text-[#526A76] hover:text-[#0B2D3E]'
                }`}
              >
                End User
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'dev'}
                onClick={() => setTab('dev')}
                className={`pressable rounded-[7px] px-4 py-1.5 text-[13px] font-semibold ${
                  tab === 'dev'
                    ? 'bg-[#0284C7] text-white shadow-[0_4px_12px_-4px_rgba(2,132,199,0.6)]'
                    : 'text-[#526A76] hover:text-[#0B2D3E]'
                }`}
              >
                From Source
              </button>
            </div>
          </Reveal>

          <Reveal delay={70} y={16} className="mt-8 rounded-[20px] border border-[#DCE8EC] bg-white p-6 sm:p-8">
            {tab === 'user' ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-[17px] font-bold text-[#0B1D26]">
                    1. Launch the desktop app
                  </h3>
                  <ul className="mt-3.5 space-y-2.5 text-[14px] leading-relaxed text-[#4D6673]">
                    <li>Windows 10 / 11 (Microsoft Edge WebView2 Runtime is built in).</li>
                    <li>
                      Run <code className="rounded bg-[#F0F7FA] px-1.5 py-0.5 font-mono text-[12px] text-[#0B1D26]">VernoDownloadManagerSetup.exe</code> or extract the portable zip.
                    </li>
                    <li>
                      Closing the window minimizes to the system tray. Right-click the tray icon and choose Quit to exit.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-[17px] font-bold text-[#0B1D26]">
                    2. Load the browser extension
                  </h3>
                  <ol className="mt-3.5 list-inside list-decimal space-y-2.5 text-[14px] leading-relaxed text-[#4D6673]">
                    <li>
                      Open <code className="font-mono text-[12px] text-[#0B1D26]">chrome://extensions</code>, <code className="font-mono text-[12px] text-[#0B1D26]">edge://extensions</code>, or <code className="font-mono text-[12px] text-[#0B1D26]">brave://extensions</code>.
                    </li>
                    <li>Turn on Developer mode.</li>
                    <li>Click Load unpacked and select the <code className="font-mono text-[12px] text-[#0B1D26]">extension/</code> folder.</li>
                    <li>Check the Verno toolbar popup to confirm status shows Connected.</li>
                  </ol>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[13px] text-[#526A76]">
                  <Terminal className="h-4 w-4 text-[#0D9488]" />
                  <span>Requires Go 1.24+, Node.js, and pnpm (Inno Setup optional).</span>
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <CommandBlock label="Dev run" command={SETUP_COMMANDS.devRun} />
                  <CommandBlock label="Tests" command={SETUP_COMMANDS.runTests} />
                  <CommandBlock label="Frontend build" command={SETUP_COMMANDS.buildFrontend} />
                  <CommandBlock label="Windows binary" command={SETUP_COMMANDS.buildExe} />
                </div>
                <CommandBlock label="Installer package" command={SETUP_COMMANDS.buildInstaller} />
              </div>
            )}
          </Reveal>

          {/* Minimal changelog rows */}
          <Reveal delay={100} y={16} className="mt-10 divide-y divide-[#E6EEF1] border-t border-b border-[#E6EEF1]">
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
                  <h3 className="text-[16px] font-bold text-[#0B1D26]">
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

      {/* Second bright sunny island — Downloads (warm sky & turquoise cove) */}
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
                Choose the Windows installer or grab the portable archive.
              </p>
              <a
                href={VERNO_RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0D9488] transition-colors hover:text-[#0284C7]"
              >
                <span>See all releases on GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>

            <Reveal delay={80} scale={0.98} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="animate-bob flex flex-col justify-between rounded-2xl border border-white/90 bg-white/95 p-6 text-[#0B2D3E] shadow-[0_16px_38px_-20px_rgba(2,132,199,0.28)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F7F5] text-[#0D9488]">
                      <Download className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-[#E6F7F5] px-2.5 py-1 text-[11px] font-semibold text-[#0F766E]">
                      Recommended
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold">Windows Installer</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#526A76]">
                    Shortcuts, optional startup entry, and bundled extension folder.
                  </p>
                </div>
                <a
                  href={VERNO_DOWNLOADS.installer.url}
                  className="ink-btn mt-6 h-11 w-full text-[13px] font-semibold"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Setup (.exe)</span>
                </a>
              </div>

              <div className="animate-bob-delayed flex flex-col justify-between rounded-2xl border border-[#C6E4ED] bg-white/85 p-6 text-[#0B2D3E] shadow-[0_16px_38px_-20px_rgba(13,148,136,0.24)] backdrop-blur-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F4FC] text-[#0284C7]">
                      <Package className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[12px] text-[#526A76]">
                      {VERNO_DOWNLOADS.portable.size}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold">Portable Archive</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#526A76]">
                    Standalone executable with <code className="font-mono text-[12px]">extension/</code> and README.
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-[#D8EBF0] bg-[#F3FAFC] px-3 py-2">
                    <span className="truncate font-mono text-[11px] text-[#4A6B7A]">
                      {VERNO_DOWNLOADS.portable.sha256}
                    </span>
                    <CopyButton value={VERNO_DOWNLOADS.portable.sha256} label="SHA" />
                  </div>
                </div>
                <a
                  href={VERNO_DOWNLOADS.portable.url}
                  className="aqua-btn mt-6 h-11 w-full text-[13px] font-semibold"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Portable (.zip)</span>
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
