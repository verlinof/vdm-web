'use client'

import { useEffect, useRef } from 'react'

/**
 * Lightweight, bulletproof scroll reveal (AOS-style) following Emil Kowalski's motion rules:
 * - Visible in SSR HTML so sections can NEVER vanish
 * - Manipulates DOM styles directly inside IntersectionObserver (zero extra React re-renders)
 * - Uses threshold: 0 + bottom rootMargin + scroll fallback
 * - Respects prefers-reduced-motion
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  scale = 1,
  direction = 'up',
  once = true,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const isInOrAboveView = () => el.getBoundingClientRect().top < window.innerHeight + 60
    if (isInOrAboveView()) return

    const hiddenTransform = (() => {
      if (direction === 'left') return `translate3d(-${y}px, 0, 0) scale(${scale})`
      if (direction === 'right') return `translate3d(${y}px, 0, 0) scale(${scale})`
      if (direction === 'none') return `scale(${scale})`
      return `translate3d(0, ${y}px, 0) scale(${scale})`
    })()

    el.style.opacity = '0'
    el.style.transform = hiddenTransform
    el.style.willChange = 'opacity, transform'

    let done = false
    const show = () => {
      if (done) return
      done = true
      el.style.transition = `opacity 480ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms, transform 560ms cubic-bezier(0.23, 1, 0.32, 1) ${delay}ms`
      el.style.opacity = '1'
      el.style.transform = 'translate3d(0, 0, 0) scale(1)'
      if (once) {
        window.setTimeout(() => {
          if (el) el.style.willChange = 'auto'
        }, delay + 620)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show()
            if (once) observer.unobserve(el)
          }
        }
      },
      {
        threshold: 0,
        rootMargin: '0px 0px 80px 0px',
      }
    )

    observer.observe(el)

    const onScroll = () => {
      if (isInOrAboveView()) {
        show()
        if (once) {
          window.removeEventListener('scroll', onScroll)
          observer.unobserve(el)
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [delay, y, scale, direction, once])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
