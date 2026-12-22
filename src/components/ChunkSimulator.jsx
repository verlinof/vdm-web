'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, Wifi, WifiOff } from 'lucide-react'
import { GridNodes, SectionRule } from './SectionRule'
import Reveal from './Reveal'

const TOTAL_MB = 256
const CONNECTION_OPTIONS = [1, 4, 8, 16]

function buildChunks(count) {
  const size = TOTAL_MB / count
  return Array.from({ length: count }, (_, idx) => {
    const start = Math.round(idx * size)
    const end = idx === count - 1 ? TOTAL_MB : Math.round((idx + 1) * size)
    return {
      id: idx,
      start,
      end,
      progress: 0,
      factor: 0.8 + ((idx * 37) % 11) * 0.042,
    }
  })
}

export default function ChunkSimulator() {
  const [selectedConnections, setSelectedConnections] = useState(8)
  const [rangeSupported, setRangeSupported] = useState(true)
  const [chunks, setChunks] = useState(() => buildChunks(8))
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const rafRef = useRef(0)
  const lastRef = useRef(0)

  const effectiveConnections = rangeSupported ? selectedConnections : 1

  const resetWithCount = (count) => {
    setRunning(false)
    setElapsed(0)
    setChunks(buildChunks(count))
  }

  const handleSelectConnections = (count) => {
    setSelectedConnections(count)
    if (rangeSupported) resetWithCount(count)
  }

  const handleToggleRange = () => {
    const next = !rangeSupported
    setRangeSupported(next)
    resetWithCount(next ? selectedConnections : 1)
  }

  const overallProgress = useMemo(() => {
    const sum = chunks.reduce((acc, c) => acc + c.progress, 0)
    return sum / chunks.length
  }, [chunks])

  const downloadedMb = (overallProgress / 100) * TOTAL_MB
  const isComplete = overallProgress >= 99.99

  const activeSpeed = useMemo(() => {
    if (!running || isComplete) return 0
    return 10.5 * (1 + Math.log2(Math.min(effectiveConnections, 16)) * 0.62)
  }, [running, isComplete, effectiveConnections])

  useEffect(() => {
    if (!running) return
    lastRef.current = performance.now()
    let active = true

    const tick = (now) => {
      if (!active) return
      const dt = Math.min(0.05, (now - lastRef.current) / 1000)
      lastRef.current = now

      setElapsed((prev) => prev + dt)
      setChunks((prev) => {
        const laneRate = 10 * (1 + Math.log2(Math.max(1, prev.length)) * 0.36)
        return prev.map((c) => {
          if (c.progress >= 100) return c
          return { ...c, progress: Math.min(100, c.progress + dt * laneRate * c.factor) }
        })
      })

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      active = false
      cancelAnimationFrame(rafRef.current)
    }
  }, [running])

  useEffect(() => {
    if (running && isComplete) {
      setRunning(false)
    }
  }, [running, isComplete])

  const handleToggleRun = () => {
    if (isComplete) {
      resetWithCount(effectiveConnections)
      setTimeout(() => setRunning(true), 20)
      return
    }
    setRunning((prev) => !prev)
  }

  return (
    <section id="engine" className="relative bg-white pb-20 sm:pb-28">
      <SectionRule index="01/05" label="Multi-connection engine" />
      <GridNodes />

      <div className="mx-auto max-w-[1360px] px-6 pt-10 sm:px-10 sm:pt-14">
        {/* Giant editorial display header */}
        <Reveal className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(3.2rem,9.5vw,7.4rem)] leading-[0.86] font-bold tracking-[-0.055em] text-[#0B1D26]">
              Engine
              <span
                className="ml-3 align-top text-[clamp(1.25rem,2.4vw,2rem)] font-normal text-[#0D9488]"
                style={{ fontFamily: 'var(--font-pixelify), ui-monospace, monospace' }}
              >
                ×16
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-[15px] leading-relaxed text-[#526A76] lg:col-span-4 lg:pb-2">
            When a server supports HTTP Range requests, Verno splits the file into
            parallel lanes and downloads them together. No Range header? It falls back
            cleanly to one stream.
          </p>
        </Reveal>

        {/* Interactive simulator surface (clean bright sea-mist paper) */}
        <Reveal delay={80} scale={0.985} className="mt-12 rounded-[22px] border border-[#DCE8EC] bg-[#F4FAFC] p-5 sm:p-8">
          <div className="flex flex-col gap-5 border-b border-[#DCE8EC] pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[13px] font-medium text-[#526A76]">
                Streams
              </span>
              <div
                role="group"
                aria-label="Parallel connections"
                className="inline-flex rounded-[10px] border border-[#D4E3E8] bg-white p-1"
              >
                {CONNECTION_OPTIONS.map((count) => {
                  const active = selectedConnections === count && rangeSupported
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => handleSelectConnections(count)}
                      className={`pressable rounded-[7px] px-3.5 py-1.5 font-mono text-[13px] font-medium ${
                        active
                          ? 'bg-[#0284C7] text-white shadow-[0_4px_12px_-4px_rgba(2,132,199,0.65)]'
                          : 'text-[#526A76] hover:text-[#0B2D3E]'
                      }`}
                    >
                      {count}
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={handleToggleRange}
                className={`pressable inline-flex items-center gap-2 rounded-[10px] border px-3.5 py-2 text-[13px] font-medium ${
                  rangeSupported
                    ? 'border-[#9ADAD2] bg-[#E6F7F5] text-[#0F766E]'
                    : 'border-[#F3C8A8] bg-[#FFF4EB] text-[#B45309]'
                }`}
              >
                {rangeSupported ? (
                  <Wifi className="h-3.5 w-3.5" />
                ) : (
                  <WifiOff className="h-3.5 w-3.5" />
                )}
                <span>{rangeSupported ? 'Range on' : 'Fallback: 1 stream'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleRun}
                className="aqua-btn h-10 px-4 text-[13px] font-semibold"
              >
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>
                  {running
                    ? 'Pause'
                    : isComplete
                      ? 'Replay'
                      : downloadedMb > 0
                        ? 'Resume'
                        : 'Try simulation'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => resetWithCount(effectiveConnections)}
                aria-label="Reset simulation"
                className="ghost-btn h-10 w-10"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Crisp numeric row */}
          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
            <div>
              <div className="text-[12px] text-[#5E7784]">Active lanes</div>
              <div
                className="mt-1 text-3xl font-medium tracking-tight text-[#0B1D26]"
                style={{ fontFamily: 'var(--font-pixelify), ui-monospace, monospace' }}
              >
                {effectiveConnections}
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#5E7784]">Transferred</div>
              <div className="mt-1 font-mono text-2xl font-medium tracking-tight text-[#0B1D26]">
                {downloadedMb.toFixed(0)} / {TOTAL_MB} MB
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#5E7784]">Demo speed</div>
              <div className="mt-1 font-mono text-2xl font-medium tracking-tight text-[#0D9488]">
                {isComplete ? 'Done' : `${activeSpeed.toFixed(1)} MB/s`}
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#5E7784]">Elapsed</div>
              <div className="mt-1 font-mono text-2xl font-medium tracking-tight text-[#0B1D26]">
                {elapsed.toFixed(1)}s
              </div>
            </div>
          </div>

          {/* Combined progress */}
          <div className="mt-7">
            <div className="mb-2 flex items-center justify-between text-[12px] font-medium text-[#526A76]">
              <span>Combined transfer</span>
              <span className="font-mono text-[#0B1D26]">{overallProgress.toFixed(0)}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-[#DCEBF0]">
              <div
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5C6] to-[#14B8A6] will-change-transform"
                style={{ transform: `scaleX(${overallProgress / 100})` }}
              />
            </div>
          </div>

          {/* Individual chunk lanes */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {chunks.map((chunk) => (
              <div
                key={chunk.id}
                className="rounded-xl border border-[#DCE8EC] bg-white px-3.5 py-2.5"
              >
                <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#526A76]">
                    #{String(chunk.id + 1).padStart(2, '0')} · {chunk.start}–{chunk.end} MB
                  </span>
                  <span className="font-medium text-[#0D9488]">
                    {chunk.progress.toFixed(0)}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5EFF3]">
                  <div
                    className="h-full w-full origin-left rounded-full bg-[#0EA5C6] will-change-transform"
                    style={{ transform: `scaleX(${chunk.progress / 100})` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[12px] text-[#66808C]">
            Interactive demo showing independent HTTP Range byte lanes. Real throughput depends on your server and network.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
