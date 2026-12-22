'use client'

import { useState } from 'react'
import { CheckCircle2, Clock, Download, Globe, MousePointerClick } from 'lucide-react'
import { GridNodes, SectionRule } from './SectionRule'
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

export default function InterceptFlow() {
  const [choice, setChoice] = useState('start')
  const active = OUTCOMES[choice]

  return (
    <section id="browser" className="relative bg-white py-20 sm:py-28">
      <SectionRule index="03/05" label="Browser workflow" />
      <GridNodes />

      <div className="mx-auto max-w-[1360px] px-6 pt-10 sm:px-10 sm:pt-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal direction="left" y={18} className="lg:col-span-5">
            <h2 className="text-[clamp(2.4rem,5.2vw,4rem)] leading-[0.98] font-bold tracking-[-0.045em] text-[#0B1D26]">
              IDM-style handoff,{' '}
              <span
                className="font-normal italic text-[#0D9488]"
                style={{ fontFamily: 'var(--font-instrument-serif), Georgia, serif' }}
              >
                minus the clutter
              </span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#526A76]">
              Right-click any link, video, audio, or image in Chrome, Edge, or Brave and
              select <strong className="font-semibold text-[#0B1D26]">Download with Verno</strong>—or
              let auto-intercept pop the dialog automatically.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {BROWSERS.map((name) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8EC] bg-[#F5FAFC] px-3 py-1 text-[13px] font-medium text-[#2A434F]"
                >
                  <Globe className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>{name}</span>
                </span>
              ))}
            </div>

            {/* Warm sandy beach accent card (echoing Coral Island sand & devrangga sticky highlight) */}
            <div className="mt-8 rounded-2xl border border-[#EFE0BC] bg-[#FDF6E7] p-5">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#9A6315]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{active.pill}</span>
              </div>
              <div className="mt-1.5 text-[15px] font-bold text-[#0B1D26]">
                {active.title}
              </div>
              <p className="mt-1 text-[14px] leading-relaxed text-[#5F543D]">
                {active.description}
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" y={18} delay={80} className="lg:col-span-7">
            <div className="animate-bob rounded-[22px] border border-[#D8E5EA] bg-white p-6 shadow-[0_24px_54px_-24px_rgba(2,132,199,0.2)] sm:p-7">
              {/* Crisp desktop window bar */}
              <div className="flex items-center justify-between border-b border-[#EBF2F4] pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/verno-icon.png"
                    alt=""
                    className="h-7 w-7 rounded-[7px]"
                  />
                  <div>
                    <div className="text-[14px] font-bold text-[#0B1D26]">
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
                  <div className="mt-1 break-all font-mono text-[13px] text-[#0B1D26]">
                    verno-download-manager-v1.2.0-windows-amd64.zip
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
    </section>
  )
}
