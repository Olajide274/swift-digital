'use client'

import { useEffect, useRef, useState } from 'react'
import { LazyMotion, domAnimation, m, useAnimationControls, useReducedMotion } from 'framer-motion'
import { motionTokens, motionTransition } from '@/lib/motion'

export function MotionRoot({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add('motion-enabled')
    return () => document.documentElement.classList.remove('motion-enabled')
  }, [])
  return <LazyMotion features={domAnimation} strict>{children}</LazyMotion>
}

export function Reveal({
  children,
  className,
  as = 'div',
  delay = 0,
  distance,
  ariaLabel,
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'section' | 'article' | 'footer'
  delay?: number
  distance?: number
  ariaLabel?: string
}) {
  const elementRef = useRef<HTMLElement | null>(null)
  const controls = useAnimationControls()
  const reduceMotion = useReducedMotion()
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    let hasEntered = false
    let hasHidden = false
    const mobile = window.matchMedia('(max-width: 767px)').matches
    const hiddenState = { opacity: 0, y: reduceMotion ? 0 : -(distance ?? (mobile ? motionTokens.revealDistance.mobile : motionTokens.revealDistance.desktop)) }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return
      if (!hasHidden) {
        controls.set(hiddenState)
        hasHidden = true
      }
      if (entry.isIntersecting && !hasEntered) {
        hasEntered = true
        setEntered(true)
        requestAnimationFrame(() => controls.start({ opacity: 1, y: 0, transition: { ...(reduceMotion ? motionTransition.fast : motionTransition.base), delay: reduceMotion ? 0 : delay } }))
        observer.disconnect()
      }
    }, { rootMargin: motionTokens.viewport.margin })

    observer.observe(element)
    return () => observer.disconnect()
  }, [controls, delay, distance, reduceMotion])

  const Component = as === 'section' ? m.section : as === 'article' ? m.article : as === 'footer' ? m.footer : m.div
  return <Component ref={elementRef as never} className={`${className ?? ''} motion-reveal${entered ? ' is-visible' : ''}`} aria-label={ariaLabel} initial={false} animate={controls}>{children}</Component>
}
