'use client'

import { useState } from 'react'
import {
  Check,
  Copy,
  Download,
  FolderOpen,
  Globe,
  Monitor,
  ShieldAlert,
  Terminal,
} from 'lucide-react'
import { SETUP_COMMANDS, VERNO_DOWNLOADS } from '@/data/verno'
import { GridNodes, SectionRule } from './SectionRule'
import Reveal from './Reveal'

function CopyChip({ value, label = 'Copy' }) {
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

const WINDOWS_STEPS = [
  {
    id: 'win-1',
    number: '01',
    title: 'Download the Windows installer',
    body: 'Grab VernoDownloadManagerSetup.exe (recommended) or the portable .zip archive from v1.3.0. Windows 10 and 11 already include Microsoft Edge WebView2 Runtime.',
    cta: { label: 'Download Setup (.exe)', href: VERNO_DOWNLOADS.installer.url },
    previewType: 'download-win',
    caption: 'Optional: drop your screenshot at public/screenshots/win-installer.png',
  },
  {
    id: 'win-2',
    number: '02',
    title: 'Run the installer & open Verno',
    body: 'Follow the setup wizard to install the desktop app, Start Menu/Desktop shortcuts, optional Windows startup toggle, and the bundled extension/ folder. If Windows SmartScreen warns about an unrecognized app, click More info → Run anyway.',
    previewType: 'app-main',
    caption: 'Optional: drop your screenshot at public/screenshots/app-light-mode.png',
  },
  {
    id: 'win-3',
    number: '03',
    title: 'Load the browser extension',
    body: 'Open chrome://extensions, edge://extensions, or brave://extensions. Turn on Developer mode (top-right), click Load unpacked, and select the extension/ folder inside your Verno install directory.',
    code: 'chrome://extensions',
    previewType: 'extension-load',
    caption: 'Optional: drop your screenshot at public/screenshots/ext-load.png',
  },
  {
    id: 'win-4',
    number: '04',
    title: 'Confirm Connected & start downloading',
    body: 'Click the Verno icon in your browser toolbar and check that status shows Connected. Closing the window (X) minimizes Verno to the System Tray so links keep arriving—right-click the tray icon and choose Quit to exit fully.',
    previewType: 'extension-popup',
    caption: 'Optional: drop your screenshot at public/screenshots/ext-connected.png',
  },
]

const MAC_STEPS = [
  {
    id: 'mac-1',
    number: '01',
    title: 'Download the macOS Universal DMG',
    body: 'Grab verno-download-manager-v1.3.0-macos-universal.dmg (works on both Apple Silicon M1–M4 and Intel Macs), or pick the .zip archive.',
    cta: { label: 'Download macOS (.dmg)', href: VERNO_DOWNLOADS.macDmg.url },
    previewType: 'download-mac',
    caption: 'Optional: drop your screenshot at public/screenshots/mac-dmg.png',
  },
  {
    id: 'mac-2',
    number: '02',
    title: 'Move to Applications',
    body: 'Open the downloaded .dmg file and drag Verno Download Manager into your Applications folder.',
    previewType: 'mac-apps',
    caption: 'Optional: drop your screenshot at public/screenshots/mac-drag.png',
  },
  {
    id: 'mac-3',
    number: '03',
    title: 'Allow opening if macOS asks',
    body: 'Because the app is not notarized with an Apple Developer ID yet, macOS Gatekeeper may block the first launch. Right-click the app → Open, or clear the quarantine attribute in Terminal:',
    code: 'xattr -cr "/Applications/Verno Download Manager.app"',
    previewType: 'mac-gatekeeper',
    caption: 'Standard step for open-source macOS builds',
  },
  {
    id: 'mac-4',
    number: '04',
    title: 'Connect Chrome, Edge, or Brave',
    body: 'Download or extract the extension/ folder from the repository or archive, open your browser’s extensions page, enable Developer mode, and click Load unpacked. Confirm the popup says Connected.',
    code: 'chrome://extensions',
    previewType: 'extension-popup',
    caption: 'Works with Chrome, Edge & Brave on macOS',
  },
]

function StepPreview({ step }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#CAE7EE] bg-gradient-to-br from-[#EFF9FC] via-white to-[#FDF6E7] p-5 shadow-[0_18px_40px_-24px_rgba(2,132,199,0.25)] sm:p-6">
      {/* Interactive mock preview window */}
      <div className="overflow-hidden rounded-2xl border border-[#D4E6ED] bg-white shadow-[0_10px_28px_-16px_rgba(11,45,62,0.18)]">
        {/* Window top bar */}
        <div className="flex items-center justify-between border-b border-[#EBF2F5] bg-[#F6FBFD] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B4A]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5B942]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#14B8A6]/70" />
          </div>
          <span className="font-mono text-[11px] text-[#647D89]">
            Step {step.number}
          </span>
        </div>

        {/* Visual stage tailored per step */}
        <div className="flex min-h-[250px] flex-col items-center justify-center p-6 text-center sm:min-h-[280px]">
          {step.previewType === 'download-win' && (
            <div className="w-full max-w-xs space-y-3">
              <img
                src="/verno-icon.png"
                alt="Verno icon"
                className="animate-sway mx-auto h-14 w-14 rounded-2xl shadow-[0_8px_20px_rgba(13,148,136,0.28)]"
              />
              <div className="rounded-xl border border-[#DCE8EC] bg-[#F4FAFC] p-3.5 text-left">
                <div className="text-[11px] font-medium text-[#647D89]">Installer package</div>
                <div className="mt-0.5 truncate font-mono text-[12px] font-medium text-[#0B2D3E]">
                  VernoDownloadManagerSetup.exe
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-[#0D9488]">
                  <span>{VERNO_DOWNLOADS.version}</span>
                  <span>{VERNO_DOWNLOADS.installer.size}</span>
                </div>
              </div>
            </div>
          )}

          {step.previewType === 'download-mac' && (
            <div className="w-full max-w-xs space-y-3">
              <img
                src="/verno-icon.png"
                alt="Verno icon"
                className="animate-sway mx-auto h-14 w-14 rounded-2xl shadow-[0_8px_20px_rgba(2,132,199,0.25)]"
              />
              <div className="rounded-xl border border-[#DCE8EC] bg-[#F4FAFC] p-3.5 text-left">
                <div className="text-[11px] font-medium text-[#647D89]">Universal DMG</div>
                <div className="mt-0.5 truncate font-mono text-[12px] font-medium text-[#0B2D3E]">
                  verno-...-macos-universal.dmg
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-[#0284C7]">
                  <span>Apple Silicon &amp; Intel</span>
                  <span>{VERNO_DOWNLOADS.macDmg.size}</span>
                </div>
              </div>
            </div>
          )}

          {step.previewType === 'app-main' && (
            <div className="w-full max-w-sm space-y-2.5 text-left">
              <div className="flex items-center justify-between rounded-xl border border-[#DCE8EC] bg-[#F0F9FC] px-3.5 py-2.5">
                <span className="text-[12px] font-semibold text-[#0B2D3E]">Verno Download Manager</span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#0D9488]">
                  Light mode
                </span>
              </div>
              {[
                { name: 'dataset-2026.zip', pct: 84, speed: '14.2 MB/s' },
                { name: 'ubuntu-desktop.iso', pct: 46, speed: '9.8 MB/s' },
              ].map((item) => (
                <div key={item.name} className="rounded-xl border border-[#E6EEF1] bg-white px-3.5 py-2.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono text-[#0B2D3E]">{item.name}</span>
                    <span className="text-[#0D9488]">{item.speed}</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5EFF3]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0284C7] to-[#14B8A6]"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {step.previewType === 'mac-apps' && (
            <div className="flex items-center justify-center gap-6">
              <div className="animate-bob flex flex-col items-center gap-2">
                <img
                  src="/verno-icon.png"
                  alt="Verno"
                  className="h-14 w-14 rounded-2xl shadow-[0_10px_24px_rgba(13,148,136,0.28)]"
                />
                <span className="text-[11px] font-semibold text-[#0B2D3E]">Verno.app</span>
              </div>
              <span className="font-mono text-lg text-[#0284C7]">→</span>
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#CFE4EC] bg-[#EEF8FC] text-[#0284C7]">
                  <FolderOpen className="h-7 w-7" />
                </div>
                <span className="text-[11px] font-semibold text-[#0B2D3E]">Applications</span>
              </div>
            </div>
          )}

          {step.previewType === 'mac-gatekeeper' && (
            <div className="w-full max-w-xs space-y-3 text-left">
              <div className="flex items-start gap-3 rounded-xl border border-[#F2D59D] bg-[#FDF6E7] p-3.5">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
                <div className="text-[12px] leading-relaxed text-[#5F4B25]">
                  Run the command on the left if macOS says the app cannot be opened from an unidentified developer.
                </div>
              </div>
              <div className="rounded-xl border border-[#DCE8EC] bg-[#F4FAFC] p-3 font-mono text-[11px] text-[#0B2D3E]">
                $ xattr -cr &quot;/Applications/Verno Download Manager.app&quot;
              </div>
            </div>
          )}

          {step.previewType === 'extension-load' && (
            <div className="w-full max-w-sm space-y-3 text-left">
              <div className="flex items-center justify-between rounded-xl border border-[#DCE8EC] bg-[#F4FAFC] px-3.5 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[#0B2D3E]">
                  <Globe className="h-4 w-4 text-[#0284C7]" />
                  chrome://extensions
                </span>
                <span className="rounded-full bg-[#0D9488] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                  Dev mode ON
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg border border-[#0EA5E9] bg-[#E3F4FC] px-3 py-1.5 text-[12px] font-semibold text-[#0369A1]">
                  Load unpacked
                </span>
                <span className="text-[11px] text-[#647D89]">→ pick extension/ folder</span>
              </div>
            </div>
          )}

          {step.previewType === 'extension-popup' && (
            <div className="w-full max-w-[260px] rounded-2xl border border-[#DCE8EC] bg-white p-4 text-left shadow-[0_12px_28px_-18px_rgba(13,148,136,0.3)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img src="/verno-icon.png" alt="" className="h-7 w-7 rounded-lg" />
                  <span className="text-[13px] font-bold text-[#0B2D3E]">Verno Bridge</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F7F5] px-2 py-0.5 text-[10px] font-semibold text-[#0F766E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" />
                  Connected
                </span>
              </div>
              <div className="mt-3 rounded-lg border border-[#E6EEF1] bg-[#F6FAFC] px-3 py-2 text-[11px] text-[#526A76]">
                Auto-intercept enabled · Chrome, Edge &amp; Brave
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 text-center text-[12px] text-[#5B7A88]">
        {step.caption}
      </p>
    </div>
  )
}

export default function InstallGuide() {
  const [tab, setTab] = useState('windows')
  const [activeIndex, setActiveIndex] = useState(0)

  const steps = tab === 'windows' ? WINDOWS_STEPS : MAC_STEPS
  const activeStep = steps[activeIndex] || steps[0]

  const switchTab = (nextTab) => {
    setTab(nextTab)
    setActiveIndex(0)
  }

  return (
    <section id="setup" className="relative bg-white pb-16 sm:pb-24">
      <SectionRule index="04/04" label="Installation guide" />
      <GridNodes />

      <div className="mx-auto max-w-[1360px] px-6 pt-10 sm:px-10 sm:pt-14">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[clamp(2.5rem,5.8vw,4.5rem)] leading-[0.94] font-bold tracking-[-0.048em] text-[#0B2D3E]">
              Install{' '}
              <span
                className="font-normal italic text-[#0D9488]"
                style={{ fontFamily: 'var(--font-instrument-serif), Georgia, serif' }}
              >
                step by step
              </span>
            </h2>
            <p className="mt-3 max-w-lg text-[15px] text-[#526A76]">
              Pick your platform below and click each step to preview the setup flow.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Install platform"
            className="inline-flex w-fit rounded-[10px] border border-[#DCE8EC] bg-[#F5FAFC] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'windows'}
              onClick={() => switchTab('windows')}
              className={`pressable inline-flex items-center gap-1.5 rounded-[7px] px-3.5 py-1.5 text-[13px] font-semibold ${
                tab === 'windows'
                  ? 'bg-[#0284C7] text-white shadow-[0_4px_12px_-4px_rgba(2,132,199,0.55)]'
                  : 'text-[#526A76] hover:text-[#0B2D3E]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>Windows</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'macos'}
              onClick={() => switchTab('macos')}
              className={`pressable inline-flex items-center gap-1.5 rounded-[7px] px-3.5 py-1.5 text-[13px] font-semibold ${
                tab === 'macos'
                  ? 'bg-[#0D9488] text-white shadow-[0_4px_12px_-4px_rgba(13,148,136,0.55)]'
                  : 'text-[#526A76] hover:text-[#0B2D3E]'
              }`}
            >
              <Download className="h-3.5 w-3.5" />
              <span>macOS</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'source'}
              onClick={() => switchTab('source')}
              className={`pressable inline-flex items-center gap-1.5 rounded-[7px] px-3.5 py-1.5 text-[13px] font-semibold ${
                tab === 'source'
                  ? 'bg-[#0284C7] text-white shadow-[0_4px_12px_-4px_rgba(2,132,199,0.55)]'
                  : 'text-[#526A76] hover:text-[#0B2D3E]'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>From Source</span>
            </button>
          </div>
        </Reveal>

        {tab === 'source' ? (
          <Reveal delay={70} y={16} className="mt-8 rounded-[22px] border border-[#DCE8EC] bg-[#F7FBFC] p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2 text-[13px] text-[#526A76]">
              <Terminal className="h-4 w-4 text-[#0D9488]" />
              <span>Requires Go 1.24+, Node.js, and pnpm (Inno Setup optional for the Windows installer).</span>
            </div>
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {[
                { label: 'Run in development', cmd: SETUP_COMMANDS.devRun },
                { label: 'Run Go tests', cmd: SETUP_COMMANDS.runTests },
                { label: 'Build React frontend', cmd: SETUP_COMMANDS.buildFrontend },
                { label: 'Build Windows executable', cmd: SETUP_COMMANDS.buildExe },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-[#DCE8EC] bg-white p-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-[12px] font-medium text-[#526A76]">{item.label}</span>
                    <CopyChip value={item.cmd} />
                  </div>
                  <code className="block overflow-x-auto font-mono text-[13px] text-[#0B2D3E]">
                    {item.cmd}
                  </code>
                </div>
              ))}
            </div>
            <div className="mt-3.5 rounded-xl border border-[#DCE8EC] bg-white p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-[12px] font-medium text-[#526A76]">Build Windows installer</span>
                <CopyChip value={SETUP_COMMANDS.buildInstaller} />
              </div>
              <code className="block overflow-x-auto font-mono text-[13px] text-[#0B2D3E]">
                {SETUP_COMMANDS.buildInstaller}
              </code>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={70} y={16} className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Clickable step list */}
            <div className="space-y-3 lg:col-span-6">
              {steps.map((step, idx) => {
                const isSelected = idx === activeIndex
                return (
                  <div
                    key={step.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActiveIndex(idx)
                      }
                    }}
                    className={`pressable block w-full cursor-pointer rounded-2xl border p-5 text-left ${
                      isSelected
                        ? 'border-[#0EA5E9] bg-[#EFF8FC] shadow-[0_10px_24px_-16px_rgba(2,132,199,0.45)]'
                        : 'border-[#DCE8EC] bg-white hover:border-[#A8CDD9]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`shrink-0 text-[15px] ${
                          isSelected ? 'text-[#0284C7]' : 'text-[#73909D]'
                        }`}
                        style={{ fontFamily: 'var(--font-pixelify), ui-monospace, monospace' }}
                      >
                        {step.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[16px] font-bold text-[#0B2D3E]">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-[#4D6673]">
                          {step.body}
                        </p>

                        {isSelected && step.code && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[#CBE4EC] bg-white px-3 py-2"
                          >
                            <code className="truncate font-mono text-[12px] text-[#0B2D3E]">
                              {step.code}
                            </code>
                            <CopyChip value={step.code} />
                          </div>
                        )}

                        {isSelected && step.cta && (
                          <a
                            href={step.cta.href}
                            onClick={(e) => e.stopPropagation()}
                            className="ink-btn mt-3.5 h-9 px-3.5 text-[12px] font-semibold"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>{step.cta.label}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Interactive visual preview stage */}
            <div className="lg:col-span-6">
              <StepPreview step={activeStep} />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
