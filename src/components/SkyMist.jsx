'use client'

import { useEffect, useRef } from 'react'

const PRESETS = {
  ocean: [
    { x: 0.18, y: 0.56, r: 0.44, color: 'rgba(56, 189, 248, 0.52)', vx: 0.00022, vy: 0.00014, phase: 0 },
    { x: 0.52, y: 0.42, r: 0.48, color: 'rgba(125, 211, 252, 0.46)', vx: -0.00018, vy: 0.00016, phase: 1.7 },
    { x: 0.84, y: 0.52, r: 0.42, color: 'rgba(45, 212, 191, 0.44)', vx: -0.0002, vy: -0.00015, phase: 3.1 },
    { x: 0.36, y: 0.72, r: 0.38, color: 'rgba(20, 184, 166, 0.34)', vx: 0.00016, vy: -0.00018, phase: 4.4 },
    { x: 0.7, y: 0.36, r: 0.34, color: 'rgba(186, 230, 253, 0.58)', vx: 0.00014, vy: 0.00012, phase: 5.2 },
  ],
  sunset: [
    { x: 0.18, y: 0.62, r: 0.46, color: 'rgba(253, 186, 116, 0.46)', vx: 0.00018, vy: 0.00012, phase: 0.4 },
    { x: 0.52, y: 0.54, r: 0.48, color: 'rgba(254, 215, 170, 0.52)', vx: -0.00015, vy: 0.00014, phase: 2.1 },
    { x: 0.82, y: 0.6, r: 0.42, color: 'rgba(94, 234, 212, 0.36)', vx: -0.00018, vy: -0.00014, phase: 3.6 },
    { x: 0.34, y: 0.76, r: 0.4, color: 'rgba(125, 211, 252, 0.32)', vx: 0.00016, vy: -0.00015, phase: 4.9 },
  ],
}

/**
 * Interactive grainy gas/mist canvas inspired by devrangga.dev's .sky layer.
 * - Soft coastal mist clouds breathe continuously and swirl gently toward the cursor on hover
 * - Uses 2D canvas at capped DPR for crisp performance with zero extra dependencies
 * - Renders a gentle static mist when prefers-reduced-motion is enabled
 */
export default function SkyMist({ variant = 'ocean', className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const blobs = (PRESETS[variant] || PRESETS.ocean).map((b) => ({ ...b }))

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0, targetActive: 0 }
    let width = 0
    let height = 0
    let raf = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height)

      // Smoothly ease cursor position & hover intensity
      pointer.x += (pointer.tx - pointer.x) * 0.075
      pointer.y += (pointer.ty - pointer.y) * 0.075
      pointer.active += (pointer.targetActive - pointer.active) * 0.06

      const maxDim = Math.max(width, height)

      for (const blob of blobs) {
        const t = time * 0.00055 + blob.phase
        const driftX = Math.sin(t * 1.1) * 0.065 + Math.cos(t * 0.7) * 0.035
        const driftY = Math.cos(t * 0.9) * 0.06 + Math.sin(t * 0.6) * 0.03

        // Gentle magnetic pull toward mouse when hovered
        const baseCx = blob.x + driftX
        const baseCy = blob.y + driftY
        const dx = pointer.x - baseCx
        const dy = pointer.y - baseCy
        const pull = pointer.active * 0.14

        const cx = (baseCx + dx * pull) * width
        const cy = (baseCy + dy * pull) * height
        const radius = blob.r * maxDim * (1 + Math.sin(t * 1.3) * 0.05 + pointer.active * 0.06)

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
        grad.addColorStop(0, blob.color)
        grad.addColorStop(0.52, blob.color.replace(/[\d.]+\)$/, '0.18)'))
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // Soft top fade to pure white so the mist melts seamlessly into the page canvas
      const topFade = ctx.createLinearGradient(0, 0, 0, height * 0.42)
      topFade.addColorStop(0, '#ffffff')
      topFade.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = topFade
      ctx.fillRect(0, 0, width, height * 0.42)
    }

    resize()

    if (reducedMotion) {
      draw(0)
      window.addEventListener('resize', () => {
        resize()
        draw(0)
      })
      return
    }

    const host = canvas.parentElement
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    const onPointerMove = (e) => {
      if (!host) return
      const rect = host.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      pointer.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
      pointer.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))
      pointer.targetActive = 1
    }

    const onPointerLeave = () => {
      pointer.tx = 0.5
      pointer.ty = 0.5
      pointer.targetActive = 0
    }

    if (canHover && host) {
      host.addEventListener('pointermove', onPointerMove, { passive: true })
      host.addEventListener('pointerleave', onPointerLeave, { passive: true })
    }

    const onResize = () => resize()
    window.addEventListener('resize', onResize, { passive: true })

    const loop = (now) => {
      draw(now)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      if (canHover && host) {
        host.removeEventListener('pointermove', onPointerMove)
        host.removeEventListener('pointerleave', onPointerLeave)
      }
    }
  }, [variant])

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* Subtle tactile stipple/film grain echoing devrangga.dev's grainy sky canvas */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.11] mix-blend-multiply">
        <filter id={`mist-grain-${variant}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#mist-grain-${variant})`} />
      </svg>
    </div>
  )
}
