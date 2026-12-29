'use client'

import { useEffect, useRef } from 'react'

/**
 * Lightweight, bulletproof scroll reveal (AOS-style) following Emil Kowalski's motion rules:
 * - Visible in SSR HTML so sections can NEVER vanish
 * - Manipulates DOM styles directly inside IntersectionObserver (zero extra React re-renders)
 * - Replays smoothly when scrolling down or back up when once={false} (default)
 * - Respects prefers-reduced-motion
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  scale = 1,
  direction = 'up',
  once = false,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const hiddenTransform = (() => {
      if (direction === 'left') return `translate3d(-${y}px, 0, 0) scale(${scale})`
      if (direction === 'right') return `translate3d(${y}px, 0, 0) scale(${scale})`
      if (direction === 'none') return `scale(${scale})`
      return `translate3d(0, ${y}px, 0) scale(${scale})`
    })()

    const show = () => {
      el.style.transition = `opacity 480ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms, transform 560ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms`
      el.style.opacity = '1'
      el.style.transform = 'translate3d(0, 0, 0) scale(1)'
      if (once) {
        window.setTimeout(() => {
          if (el) el.style.willChange = 'auto'
        }, delay + 620)
      }
    }

    const hide = () => {
      el.style.transition = 'none'
      el.style.opacity = '0'
      el.style.transform = hiddenTransform
    }

    el.style.willChange = 'opacity, transform'

    const rect = el.getBoundingClientRect()
    const isCurrentlyVisible = rect.bottom > 0 && rect.top < window.innerHeight
    if (!isCurrentlyVisible) {
      hide()
    } else {
      el.style.opacity = '1'
      el.style.transform = 'translate3d(0, 0, 0) scale(1)'
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            // Double rAF ensures the browser commits the hidden frame before transitioning
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                show()
              })
            })
            if (once) observer.unobserve(el)
          } else if (!once) {
            hide()
          }
        }
      },
      {
        threshold: 0,
        rootMargin: '0px 0px 0px 0px',
      }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      if (el) el.style.willChange = 'auto'
    }
  }, [delay, y, scale, direction, once])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
