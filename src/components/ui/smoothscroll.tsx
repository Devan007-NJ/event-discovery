'use client'
import React, { useEffect, useRef } from 'react'

type Props = {
  children: React.ReactNode
  // optional: disable smoothing on demand
  enabled?: boolean
}

export default function SmoothScroll({ children, enabled = true }: Props) {
  const contentRef = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!enabled) return
    if (typeof window === 'undefined') return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return // honour user preference

    const content = contentRef.current
    if (!content) return

    let current = 0
    let target = 0
    const ease = 0.085

    // set body height to content height so native scrollbar still works
    const setBodyHeight = () => {
      const height = content.getBoundingClientRect().height
      document.body.style.height = `${Math.ceil(height)}px`
    }

    const onScroll = () => {
      target = window.scrollY || window.pageYOffset
    }

    const onResize = () => {
      setBodyHeight()
      // in case of big resize, snap current/target to avoid jump
      target = window.scrollY || window.pageYOffset
      current = target
      content.style.transform = `translateY(-${current}px)`
    }

    const loop = () => {
      // linear interpolation
      current += (target - current) * ease
      const rounded = Math.round(current * 100) / 100
      content.style.transform = `translateY(-${rounded}px)`
      rafRef.current = requestAnimationFrame(loop)
    }

    // initial setup
    content.style.willChange = 'transform'
    content.style.position = 'fixed'
    content.style.top = '0'
    content.style.left = '0'
    content.style.width = '100%'

    setBodyHeight()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    // set initial positions
    onScroll()
    current = target
    loop()

    return () => {
      // cleanup
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      // reset body height and content styles
      document.body.style.height = ''
      if (content) {
        content.style.willChange = ''
        content.style.position = ''
        content.style.top = ''
        content.style.left = ''
        content.style.width = ''
        content.style.transform = ''
      }
    }
  }, [enabled])

  return (
    <div ref={contentRef}>
      {children}
    </div>
  )
}
