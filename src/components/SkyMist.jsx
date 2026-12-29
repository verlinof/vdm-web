'use client'

import { useEffect, useRef } from 'react'

const PRESETS = {
  ocean: [
    { x: 0.16, y: 0.48, r: 0.42, color: 'rgba(14, 165, 233, 0.56)', phase: 0 },
    { x: 0.5, y: 0.34, r: 0.46, color: 'rgba(56, 189, 248, 0.52)', phase: 1.7 },
    { x: 0.84, y: 0.44, r: 0.42, color: 'rgba(20, 184, 166, 0.48)', phase: 3.1 },
    { x: 0.32, y: 0.62, r: 0.38, color: 'rgba(45, 212, 191, 0.4)', phase: 4.4 },
    { x: 0.68, y: 0.28, r: 0.34, color: 'rgba(125, 211, 252, 0.54)', phase: 5.2 },
  ],
  sunset: [
    { x: 0.18, y: 0.56, r: 0.44, color: 'rgba(251, 146, 60, 0.48)', phase: 0.4 },
    { x: 0.52, y: 0.48, r: 0.48, color: 'rgba(253, 186, 116, 0.54)', phase: 2.1 },
    { x: 0.82, y: 0.54, r: 0.42, color: 'rgba(45, 212, 191, 0.42)', phase: 3.6 },
    { x: 0.34, y: 0.7, r: 0.4, color: 'rgba(56, 189, 248, 0.38)', phase: 4.9 },
  ],
}

const CLICK_COLORS = {
  ocean: ['rgba(14, 165, 233, 0.45)', 'rgba(20, 184, 166, 0.42)'],
  sunset: ['rgba(251, 146, 60, 0.42)', 'rgba(45, 212, 191, 0.38)'],
}

/**
 * Interactive grainy gas/mist canvas inspired by devrangga.dev's .sky layer.
 * - Gas clouds drift continuously, swirl noticeably toward the cursor on hover,
 *   and emit expanding mist ripples/bursts when clicked anywhere in the section.
 * - Respects prefers-reduced-motion.
 */
export default function SkyMist({ variant = 'ocean', className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const blobs = (PRESETS[variant] || PRESETS.ocean).map((b) => ({
      ...b,
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
    }))
    const ripples = []

    const pointer = { x: 0.5, y: 0.42, tx: 0.5, ty: 0.42, active: 0, targetActive: 0 }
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
      pointer.x += (pointer.tx - pointer.x) * 0.1
      pointer.y += (pointer.ty - pointer.y) * 0.1
      pointer.active += (pointer.targetActive - pointer.active) * 0.08

      const maxDim = Math.max(width, height)

      for (const blob of blobs) {
        // Spring-damped impulse from clicks
        blob.vx += -blob.ox * 0.025
        blob.vy += -blob.oy * 0.025
        blob.vx *= 0.88
        blob.vy *= 0.88
        blob.ox += blob.vx
        blob.oy += blob.vy

        const t = time * 0.0008 + blob.phase
        const driftX = Math.sin(t * 1.15) * 0.08 + Math.cos(t * 0.72) * 0.04
        const driftY = Math.cos(t * 0.95) * 0.065 + Math.sin(t * 0.65) * 0.035

        // Noticeable magnetic swirl toward mouse when hovered
        const baseCx = blob.x + driftX + blob.ox
        const baseCy = blob.y + driftY + blob.oy
        const dx = pointer.x - baseCx
        const dy = pointer.y - baseCy
        const pull = pointer.active * 0.28

        const cx = (baseCx + dx * pull) * width
        const cy = (baseCy + dy * pull) * height
        const radius = blob.r * maxDim * (1 + Math.sin(t * 1.4) * 0.06 + pointer.active * 0.08)

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
        grad.addColorStop(0, blob.color)
        grad.addColorStop(0.5, blob.color.replace(/[\d.]+\)$/, '0.22)'))
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // Cursor-following glowing gas orb when hovering
      if (pointer.active > 0.02) {
        const px = pointer.x * width
        const py = pointer.y * height
        const pr = maxDim * 0.26
        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, pr)
        const baseColor = variant === 'sunset' ? '251, 146, 60' : '14, 165, 233'
        pGrad.addColorStop(0, `rgba(${baseColor}, ${(0.32 * pointer.active).toFixed(3)})`)
        pGrad.addColorStop(0.55, `rgba(45, 212, 191, ${(0.18 * pointer.active).toFixed(3)})`)
        pGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
        ctx.fillStyle = pGrad
        ctx.beginPath()
        ctx.arc(px, py, pr, 0, Math.PI * 2)
        ctx.fill()
      }

      // Expanding click mist bursts
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]
        rp.progress += 0.018
        if (rp.progress >= 1) {
          ripples.splice(i, 1)
          continue
        }
        const ease = 1 - Math.pow(1 - rp.progress, 3)
        const rad = maxDim * (0.06 + ease * 0.42)
        const alpha = (1 - rp.progress) * 0.42
        const rGrad = ctx.createRadialGradient(rp.x * width, rp.y * height, rad * 0.12, rp.x * width, rp.y * height, rad)
        rGrad.addColorStop(0, rp.color.replace(/[\d.]+\)$/, `${(alpha * 0.35).toFixed(3)})`))
        rGrad.addColorStop(0.65, rp.color.replace(/[\d.]+\)$/, `${alpha.toFixed(3)})`))
        rGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
        ctx.fillStyle = rGrad
        ctx.beginPath()
        ctx.arc(rp.x * width, rp.y * height, rad, 0, Math.PI * 2)
        ctx.fill()
      }

      // Soft top fade to pure white so the mist melts seamlessly into the page canvas
      const topFade = ctx.createLinearGradient(0, 0, 0, height * 0.36)
      topFade.addColorStop(0, '#ffffff')
      topFade.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = topFade
      ctx.fillRect(0, 0, width, height * 0.36)
    }

    resize()

    if (reducedMotion) {
      draw(0)
      const onStaticResize = () => {
        resize()
        draw(0)
      }
      window.addEventListener('resize', onStaticResize)
      return () => window.removeEventListener('resize', onStaticResize)
    }

    const host = canvas.parentElement?.parentElement || canvas.parentElement
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    const getNorm = (e) => {
      if (!host) return { x: 0.5, y: 0.5 }
      const rect = host.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return { x: 0.5, y: 0.5 }
      return {
        x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
        y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
      }
    }

    const onPointerMove = (e) => {
      const p = getNorm(e)
      pointer.tx = p.x
      pointer.ty = p.y
      pointer.targetActive = 1
    }

    const onPointerLeave = () => {
      pointer.tx = 0.5
      pointer.ty = 0.42
      pointer.targetActive = 0
    }

    const onPointerDown = (e) => {
      const p = getNorm(e)
      pointer.tx = p.x
      pointer.ty = p.y
      pointer.targetActive = 1

      const palette = CLICK_COLORS[variant] || CLICK_COLORS.ocean
      ripples.push({
        x: p.x,
        y: p.y,
        progress: 0,
        color: palette[ripples.length % palette.length],
      })

      // Push nearby gas clouds outward smoothly with a swirling impulse
      for (const blob of blobs) {
        const dx = blob.x - p.x
        const dy = blob.y - p.y
        const dist = Math.hypot(dx, dy) + 0.08
        const force = Math.min(0.06, 0.022 / dist)
        // Radial push + subtle tangential swirl
        blob.vx += (dx / dist) * force - (dy / dist) * force * 0.45
        blob.vy += (dy / dist) * force + (dx / dist) * force * 0.45
      }
    }

    if (host) {
      if (canHover) {
        host.addEventListener('pointermove', onPointerMove, { passive: true })
        host.addEventListener('pointerleave', onPointerLeave, { passive: true })
      }
      host.addEventListener('pointerdown', onPointerDown, { passive: true })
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
      if (host) {
        if (canHover) {
          host.removeEventListener('pointermove', onPointerMove)
          host.removeEventListener('pointerleave', onPointerLeave)
        }
        host.removeEventListener('pointerdown', onPointerDown)
      }
    }
  }, [variant])

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* Subtle tactile stipple/film grain echoing devrangga.dev's grainy sky canvas */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.12] mix-blend-multiply">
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
