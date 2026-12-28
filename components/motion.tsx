'use client'

import { createContext, useContext, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'

type RevealGroupContextValue = { indexFor: (key: string) => number; stagger: boolean }
const RevealGroupContext = createContext<RevealGroupContextValue | null>(null)

export function MotionRoot({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionMode = () => {
      root.classList.toggle('motion-enabled', !motionQuery.matches && 'IntersectionObserver' in window)
    }
    updateMotionMode()
    motionQuery.addEventListener('change', updateMotionMode)
    return () => {
      motionQuery.removeEventListener('change', updateMotionMode)
      root.classList.remove('motion-enabled')
    }
  }, [])

  return <LazyMotion features={domAnimation}>{children}</LazyMotion>
}

export function Reveal({
  children,
  className,
  as = 'div',
  ariaLabel,
  id,
  'aria-labelledby': labelledBy,
  ready = true,
  delay = 0,
  staggerGroup = false,
  direction = 'up',
  href,
  target,
  rel,
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'section' | 'article' | 'footer' | 'p' | 'h1' | 'h2' | 'h3' | 'li' | 'ul' | 'details' | 'a'
  ariaLabel?: string
  id?: string
  'aria-labelledby'?: string
  ready?: boolean
  delay?: number
  duration?: number
  staggerGroup?: boolean
  direction?: 'up' | 'left' | 'right' | 'grid'
  href?: string
  target?: string
  rel?: string
}) {
  const parentGroup = useContext(RevealGroupContext)
  const itemId = useId()
  const itemRef = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)
  const indicesRef = useRef(new Map<string, number>())
  const group = useMemo<RevealGroupContextValue>(() => ({
    indexFor: (key) => {
      const existing = indicesRef.current.get(key)
      if (existing !== undefined) return existing
      const index = indicesRef.current.size
      indicesRef.current.set(key, index)
      return index
    },
    stagger: staggerGroup,
  }), [staggerGroup])
  const index = parentGroup?.stagger ? parentGroup.indexFor(itemId) : 0
  const style = { '--reveal-delay': `${delay + index * (parentGroup?.stagger ? 80 : 0)}ms` } as CSSProperties
  const components = { div: 'div', section: 'section', article: 'article', footer: 'footer', p: 'p', h1: 'h1', h2: 'h2', h3: 'h3', li: 'li', ul: 'ul', details: 'details', a: 'a' }
  const Component = components[as] as React.ElementType
  const childGroup = staggerGroup ? group : parentGroup ?? group

  useEffect(() => {
    const element = itemRef.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    if (!ready) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setVisible(true)
      observer.unobserve(entry.target)
    }, { threshold: 0.01 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ready])

  return <Component
    ref={itemRef as never}
    id={id}
    href={href}
    target={target}
    rel={rel}
    aria-label={ariaLabel}
    aria-labelledby={labelledBy}
    className={`motion-reveal${direction === 'grid' ? ' motion-card' : ''}${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
    data-motion-direction={direction === 'grid' ? undefined : direction}
    style={style}
  >
    <RevealGroupContext.Provider value={childGroup}>{children}</RevealGroupContext.Provider>
  </Component>
}
