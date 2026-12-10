'use client'

import { createContext, useContext, useEffect, useId, useMemo, useRef, useState } from 'react'
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'
import { motionTokens } from '@/lib/motion'

type RevealGroupContextValue = { indexFor: (key: string) => number; indices: Map<string, number>; mobile: boolean; reduceMotion: boolean }
const RevealGroupContext = createContext<RevealGroupContextValue | null>(null)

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
  ariaLabel,
  id,
  'aria-labelledby': labelledBy,
  ready = true,
  duration,
  delay = 0,
  staggerGroup = false,
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'section' | 'article' | 'footer' | 'p' | 'h1' | 'h2' | 'h3'
  ariaLabel?: string
  id?: string
  'aria-labelledby'?: string
  ready?: boolean
  duration?: number
  delay?: number
  staggerGroup?: boolean
}) {
  const parentGroup = useContext(RevealGroupContext)
  const reduceMotion = useReducedMotion() ?? false
  const [mobile, setMobile] = useState(false)
  const itemId = useId()
  const itemRef = useRef<HTMLElement | null>(null)
  const indicesRef = useRef(new Map<string, number>())
  const group = useMemo<RevealGroupContextValue>(() => ({
    indexFor: (key) => {
      const existing = indicesRef.current.get(key)
      if (existing !== undefined) return existing
      const index = indicesRef.current.size
      indicesRef.current.set(key, index)
      return index
    },
    indices: indicesRef.current,
    mobile,
    reduceMotion,
  }), [mobile, reduceMotion])

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)')
    const update = () => setMobile(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const components = { div: m.div, section: m.section, article: m.article, footer: m.footer, p: m.p, h1: m.h1, h2: m.h2, h3: m.h3 }
  const Component = components[as]
  const variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : mobile ? motionTokens.revealDistance.mobile : motionTokens.revealDistance.desktop },
    visible: (index = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? motionTokens.duration.fast : duration ?? (mobile ? motionTokens.duration.mobile : motionTokens.duration.base),
        ease: reduceMotion ? motionTokens.uiEase : motionTokens.ease,
        delay: delay + (Math.min(index, 5) - index) * (mobile ? motionTokens.mobileStagger : motionTokens.stagger),
        ...(staggerGroup ? { staggerChildren: reduceMotion ? 0 : mobile ? motionTokens.mobileStagger : motionTokens.stagger } : {}),
      },
    }),
  }

  if (parentGroup) {
    const index = parentGroup.indexFor(itemId)
    return <Component
      ref={itemRef as never}
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={labelledBy}
      className={className}
      variants={variants}
      custom={index}
      onAnimationStart={() => { if (itemRef.current) itemRef.current.style.willChange = 'transform, opacity' }}
      onAnimationComplete={() => { if (itemRef.current) itemRef.current.style.willChange = '' }}
    >
      <RevealGroupContext.Provider value={staggerGroup ? group : parentGroup}>{children}</RevealGroupContext.Provider>
    </Component>
  }

  return <Component
    id={id}
    aria-label={ariaLabel}
    aria-labelledby={labelledBy}
    className={className}
    variants={{
      hidden: {},
      visible: { transition: { staggerChildren: reduceMotion ? 0 : mobile ? motionTokens.mobileStagger : motionTokens.stagger } },
    }}
    initial="hidden"
    whileInView={ready ? 'visible' : undefined}
    viewport={{ once: motionTokens.viewport.once, amount: mobile ? 0.01 : motionTokens.viewport.amount }}
  >
    <RevealGroupContext.Provider value={group}>{children}</RevealGroupContext.Provider>
  </Component>
}
