'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { SectionRule } from './SectionRule'
import BrightWaves from './BrightWaves'
import Reveal from './Reveal'

const FEATURE_ROWS = [
  {
    id: '001',
    title: 'Atomic pause, resume & queue recovery',
    summary:
      'Every chunk’s exact byte offset is written atomically to disk so paused or interrupted transfers pick up right where they left off.',
    meta: '%APPDATA%\\VernoDownloadManager\\state.json',
    tags: ['Go', 'Atomic JSON', 'Zero data loss'],
  },
  {
    id: '002',
    title: 'Native OS completion notifications',
    summary:
      'Added in v1.2.0: native Windows toasts (and macOS notifications via osascript) fire even when Verno is minimized to the system tray. Click the toast to reveal the file or use Open file / Open folder directly.',
    meta: 'Windows Toast · macOS osascript',
    tags: ['v1.2.0', 'Open file', 'Open folder'],
  },
  {
    id: '003',
    title: 'Hardened local browser bridge',
    summary:
      'Communicates directly with the Chrome, Edge, or Brave extension on your own machine—no Docker, external database, or separate server setup required. Non-extension web origins are rejected with HTTP 403.',
    meta: '127.0.0.1:19876',
    tags: ['Loopback only', '403 origin guard', 'MV3'],
  },
  {
    id: '004',
    title: 'System tray, startup & single-instance lock',
    summary:
      'Closing the main window minimizes Verno quietly to the system tray so browser links keep arriving. Pass --minimized or enable automatic Windows startup to stay completely out of the way.',
    meta: 'Show Verno · Pause All · Quit',
    tags: ['Windows 10/11', 'WebView2', 'Low overhead'],
  },
]

export default function Features() {
  const [openId, setOpenId] = useState('001')

  return (
    <section id="features" className="relative px-3 py-6 sm:px-6">
      {/* Bright sunlit tropical lagoon block */}
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[26px] border border-[#CAE7EE] bg-gradient-to-br from-[#E2F5FA] via-[#ECF9FC] to-[#E6F8F3] text-[#0B2D3E] sm:rounded-[32px]">
        <SectionRule index="02/05" label="Core capabilities" />

        <div className="mx-auto max-w-[1360px] px-6 pt-10 pb-8 sm:px-10 sm:pt-14 sm:pb-12">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end" y={18}>
            <h2 className="text-[clamp(3.1rem,9.2vw,7.2rem)] leading-[0.86] font-bold tracking-[-0.055em] text-[#0B2D3E]">
              Features.
              <span
                className="ml-3 align-top text-[clamp(1.2rem,2.2vw,1.8rem)] font-normal text-[#0D9488]"
                style={{ fontFamily: 'var(--font-pixelify), ui-monospace, monospace' }}
              >
                (4)
              </span>
            </h2>
            <p className="max-w-xs text-[14px] leading-relaxed text-[#466A7A]">
              Everything packed into one native Windows executable—without heavy runtimes.
            </p>
          </Reveal>

          <Reveal delay={70} y={16} className="mt-14 border-t border-[#C6E2E9]">
            {FEATURE_ROWS.map((row) => {
              const isOpen = openId === row.id
              return (
                <div key={row.id} className="border-b border-[#C6E2E9]">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : row.id)}
                    aria-expanded={isOpen}
                    className="pressable flex w-full items-center justify-between gap-6 py-6 text-left sm:py-7"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span
                        className="shrink-0 text-[15px] text-[#0284C7]"
                        style={{ fontFamily: 'var(--font-pixelify), ui-monospace, monospace' }}
                      >
                        {row.id}
                      </span>
                      <span className="text-xl font-semibold tracking-[-0.02em] text-[#0B2D3E] sm:text-2xl">
                        {row.title}
                      </span>
                    </div>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#0D9488] bg-[#0D9488] text-white'
                          : 'border-[#B8D9E2] bg-white/85 text-[#2C5568]'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <div className="accordion-panel" data-open={isOpen}>
                    <div className="accordion-panel-inner">
                      <div className="grid grid-cols-1 gap-6 pb-8 pl-0 sm:pl-[52px] md:grid-cols-12">
                        <div className="md:col-span-7">
                          <p className="max-w-xl text-[15px] leading-relaxed text-[#3E6272]">
                            {row.summary}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {row.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-[#C0E0E8] bg-white/90 px-3 py-1 text-[12px] font-medium text-[#0E6478]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-start md:col-span-5 md:justify-end">
                          <code className="rounded-lg border border-[#BFE0E8] bg-white/90 px-3.5 py-2 font-mono text-[12px] text-[#0F766E]">
                            {row.meta}
                          </code>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </Reveal>
        </div>

        {/* Gentle animated turquoise waves along the bottom edge */}
        <BrightWaves
          backColor="rgba(56, 189, 248, 0.16)"
          midColor="rgba(20, 184, 166, 0.18)"
          frontColor="rgba(255, 255, 255, 0.85)"
          heightClass="h-12 sm:h-16"
        />
      </div>
    </section>
  )
}
