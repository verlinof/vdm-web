'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Lightweight, GPU-only scroll reveal (AOS-style) following Emil Kowalski's motion rules:
 * - transform + opacity only (no layout shift, no scale(0))
 * - fast ease-out curve cubic-bezier(0.23, 1, 0.32, 1)
 * - triggers once as elements enter the viewport
 * - instant visible fallback for prefers-reduced-motion
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  scale = 1,
  direction = 'up',
  once = true,
  threshold = 0.12,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            if (once) observer.unobserve(el)
          } else if (!once) {
            setVisible(false)
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once, threshold])

  const hiddenTransform = (() => {
    if (direction === 'left') return `translate3d(-${y}px, 0, 0) scale(${scale})`
    if (direction === 'right') return `translate3d(${y}px, 0, 0) scale(${scale})`
    if (direction === 'none') return `scale(${scale})`
    return `translate3d(0, ${y}px, 0) scale(${scale})`
  })()

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
        transition: `opacity 520ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms, transform 620ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms`,
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  )
}
