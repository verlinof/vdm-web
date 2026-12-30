'use client'

import { useState } from 'react'
import { CheckCircle2, Clock, Download, Globe, MousePointerClick } from 'lucide-react'
import { VERNO_DOWNLOADS } from '@/data/verno'
import { SectionRule } from './SectionRule'
import Reveal from './Reveal'

const OUTCOMES = {
  start: {
    title: 'Multi-thread download started',
    description:
      'Allocates parallel Range chunks immediately, tracks byte offsets in state.json, and sends a native toast when finished.',
    pill: 'Active · 8 lanes',
  },
  later: {
    title: 'Saved to queue as paused',
    description:
      'File size, resume capability, and destination folder are stored so you can resume whenever you want.',
    pill: 'Queued · Paused',
  },
  browser: {
    title: 'Returned safely to browser',
    description:
      'Cancels the intercept in Verno and lets Chrome, Edge, or Brave finish the file normally with zero friction.',
    pill: 'Fallback · Browser',
  },
}

const BROWSERS = ['Chrome', 'Edge', 'Brave']

export default function InterceptFlow({ release = VERNO_DOWNLOADS }) {
  const [choice, setChoice] = useState('start')
  const active = OUTCOMES[choice]

  return (
    <section id="browser" className="relative my-8 bg-white">
      {/* Top organic wavy sand edge (non-boxy shoreline curve) */}
      <div aria-hidden="true" className="relative -mb-px w-full overflow-hidden leading-none">
        <svg
          className="block h-12 w-full sm:h-20"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,74 C190,118 390,18 640,56 C890,94 1160,12 1440,68 L1440,120 L0,120 Z"
            fill="#faf1db"
          />
          <path
            d="M0,88 C240,124 460,36 720,72 C980,108 1220,30 1440,80"
            fill="none"
            stroke="rgba(196, 158, 92, 0.22)"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Textured sunlit sand body */}
      <div className="sand-band relative overflow-hidden pb-14 sm:pb-20">
        {/* Subtle organic sand dune highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,250,235,0.75)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(218,184,116,0.28)_0%,transparent_72%)]"
        />

        {/* Delicate shoreline SVG grain overlay */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] mix-blend-multiply"
        >
          <filter id="sandNoise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#sandNoise)" />
        </svg>

        <div className="relative z-10">
          <SectionRule index="03/04" label="Browser workflow" />

          <div className="mx-auto max-w-[1360px] px-6 pt-8 sm:px-10 sm:pt-12">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <Reveal direction="left" y={18} className="lg:col-span-5">
                <h2 className="text-[clamp(2.4rem,5.2vw,4rem)] leading-[0.98] font-bold tracking-[-0.045em] text-[#2B2418]">
                  IDM-style handoff,{' '}
                  <span
                    className="font-normal italic text-[#0D9488]"
                    style={{ fontFamily: 'var(--font-instrument-serif), Georgia, serif' }}
                  >
                    minus the clutter
                  </span>
                </h2>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#5E513B]">
                  Right-click any link, video, audio, or image in Chrome, Edge, or Brave and
                  select <strong className="font-semibold text-[#2B2418]">Download with Verno</strong>—or
                  let auto-intercept pop the dialog automatically.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {BROWSERS.map((name) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E2CFA6] bg-white/85 px-3 py-1 text-[13px] font-medium text-[#3D3323] backdrop-blur-sm"
                    >
                      <Globe className="h-3.5 w-3.5 text-[#0D9488]" />
                      <span>{name}</span>
                    </span>
                  ))}
                </div>

                {/* Crisp sea-glass accent card contrasting warmly against the sand */}
                <div className="mt-8 rounded-2xl border border-[#BFE3EA] bg-white/90 p-5 shadow-[0_12px_30px_-20px_rgba(13,148,136,0.3)] backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#0F766E]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{active.pill}</span>
                  </div>
                  <div className="mt-1.5 text-[15px] font-bold text-[#0B2D3E]">
                    {active.title}
                  </div>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#4C6875]">
                    {active.description}
                  </p>
                </div>
              </Reveal>

              <Reveal direction="right" y={18} delay={80} className="lg:col-span-7">
                <div className="animate-bob rounded-[22px] border border-[#E6D6B5] bg-white/95 p-6 shadow-[0_26px_56px_-24px_rgba(122,92,38,0.22)] sm:p-7">
                  {/* Crisp desktop window bar */}
                  <div className="flex items-center justify-between border-b border-[#EBF2F4] pb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src="/verno-icon.png"
                        alt=""
                        className="h-7 w-7 rounded-[7px]"
                      />
                      <div>
                        <div className="text-[14px] font-bold text-[#0B2D3E]">
                          New download
                        </div>
                        <div className="text-[12px] text-[#647D89]">
                          Extension bridge · 127.0.0.1:19876
                        </div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F5] px-2.5 py-1 text-[12px] font-medium text-[#0F766E]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" />
                      Connected
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="rounded-xl border border-[#E6EEF1] bg-[#F6FAFC] p-3.5">
                      <div className="text-[11px] font-medium text-[#647D89]">File name</div>
                      <div className="mt-1 break-all font-mono text-[13px] text-[#0B2D3E]">
                        {release.portable.filename}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#E6EEF1] bg-[#F6FAFC] p-3.5">
                        <div className="text-[11px] font-medium text-[#647D89]">Save folder</div>
                        <div className="mt-1 truncate font-mono text-[12px] text-[#28424F]">
                          C:\Users\You\Downloads\
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#E6EEF1] bg-[#F6FAFC] p-3.5">
                        <div className="text-[11px] font-medium text-[#647D89]">Probe status</div>
                        <div className="mt-1 text-[12px] font-semibold text-[#0D9488]">
                          Range supported · Resume ready
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setChoice('start')}
                      className={
                        choice === 'start'
                          ? 'aqua-btn h-10 px-4 text-[13px] font-semibold'
                          : 'ghost-btn h-10 px-4 text-[13px] font-medium'
                      }
                    >
                      <Download className="h-4 w-4" />
                      <span>Start download</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setChoice('later')}
                      className={
                        choice === 'later'
                          ? 'ink-btn h-10 px-4 text-[13px] font-semibold'
                          : 'ghost-btn h-10 px-4 text-[13px] font-medium'
                      }
                    >
                      <Clock className="h-4 w-4" />
                      <span>Download later</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setChoice('browser')}
                      className={
                        choice === 'browser'
                          ? 'ink-btn h-10 px-4 text-[13px] font-semibold sm:ml-auto'
                          : 'ghost-btn h-10 px-4 text-[13px] font-medium sm:ml-auto'
                      }
                    >
                      <MousePointerClick className="h-4 w-4" />
                      <span>Use browser</span>
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom organic wavy sand edge fading cleanly back into white */}
      <div aria-hidden="true" className="relative -mt-px w-full overflow-hidden leading-none">
        <svg
          className="block h-12 w-full sm:h-20"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,48 C260,108 520,10 820,66 C1100,118 1280,26 1440,58 L1440,0 L0,0 Z"
            fill="#f9efd8"
          />
          <path
            d="M0,34 C290,94 560,-2 840,52 C1110,104 1290,18 1440,44"
            fill="none"
            stroke="rgba(196, 158, 92, 0.18)"
            strokeWidth="2"
          />
        </svg>
      </div>
    </section>
  )
}
