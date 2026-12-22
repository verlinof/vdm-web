'use client'

import { useState } from 'react'
import { FolderCode } from 'lucide-react'
import { ARCHITECTURE_MODULES, LANGUAGE_BREAKDOWN } from '@/data/verno'
import { GridNodes, SectionRule } from './SectionRule'
import Reveal from './Reveal'

export default function Architecture() {
  const [selectedPath, setSelectedPath] = useState(ARCHITECTURE_MODULES[0].path)
  const active =
    ARCHITECTURE_MODULES.find((m) => m.path === selectedPath) || ARCHITECTURE_MODULES[0]

  return (
    <section id="codebase" className="relative bg-white pb-20 sm:pb-28">
      <SectionRule index="04/05" label="Repository architecture" />
      <GridNodes />

      <div className="mx-auto max-w-[1360px] px-6 pt-10 sm:px-10 sm:pt-14">
        <Reveal className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(3rem,8.8vw,6.8rem)] leading-[0.86] font-bold tracking-[-0.055em] text-[#0B2D3E]">
              Codebase.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#526A76] lg:col-span-4 lg:pb-2">
            Small, readable Go packages paired with an embedded Vite + React UI and a
            Manifest V3 browser extension.
          </p>
        </Reveal>

        {/* Language bar */}
        <Reveal delay={60} y={14} className="mt-10">
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#E9F1F4]">
            {LANGUAGE_BREAKDOWN.map((lang) => (
              <div
                key={lang.name}
                style={{ width: `${lang.share}%`, backgroundColor: lang.color }}
                title={`${lang.name}: ${lang.share}%`}
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#526A76]">
            {LANGUAGE_BREAKDOWN.map((lang) => (
              <span key={lang.name} className="inline-flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="font-medium text-[#0B2D3E]">{lang.name}</span>
                <span className="font-mono text-[#68828F]">{lang.share}%</span>
              </span>
            ))}
          </div>
        </Reveal>

        {/* Crisp bright ocean module explorer */}
        <Reveal delay={100} y={18} className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-7">
            {ARCHITECTURE_MODULES.map((mod) => {
              const selected = mod.path === active.path
              return (
                <button
                  key={mod.path}
                  type="button"
                  onClick={() => setSelectedPath(mod.path)}
                  className={`pressable flex items-center justify-between rounded-xl border px-4 py-3 text-left ${
                    selected
                      ? 'border-[#0EA5E9] bg-[#E3F4FC] text-[#074463] shadow-[0_6px_18px_-10px_rgba(2,132,199,0.45)]'
                      : 'border-[#DCE8EC] bg-[#F8FCFD] text-[#28424F] hover:border-[#9ECAD9] hover:bg-white'
                  }`}
                >
                  <span className="truncate font-mono text-[13px] font-medium">
                    {mod.path}
                  </span>
                  <span
                    className={`ml-3 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      selected
                        ? 'bg-white/90 text-[#0284C7]'
                        : 'text-[#6A838F]'
                    }`}
                  >
                    {mod.lang}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="animate-bob-delayed flex flex-col justify-between rounded-[20px] border border-[#CAE7EE] bg-gradient-to-br from-[#F0FAFD] to-[#E9F8F5] p-7 shadow-[0_14px_34px_-22px_rgba(2,132,199,0.3)] lg:col-span-5">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0D9488] shadow-[0_2px_10px_rgba(2,132,199,0.1)]">
                <FolderCode className="h-5 w-5" />
              </div>
              <div className="mt-5 font-mono text-[13px] font-medium text-[#0284C7]">
                {active.path}
              </div>
              <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#0B2D3E]">
                {active.role}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#456777]">
                {active.detail}
              </p>
            </div>
            <div className="mt-6 border-t border-[#CBE4EC] pt-4 text-[12px] font-medium text-[#5B7D8C]">
              Language / tool: <span className="text-[#0B2D3E]">{active.lang}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
