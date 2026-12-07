export const motionTokens = {
  ease: [0.22, 1, 0.36, 1] as const,
  duration: {
    fast: 0.2,
    base: 0.45,
    slow: 0.7,
    step: 0.3,
    modal: 0.25,
  },
  stagger: 0.06,
  revealDistance: {
    desktop: 16,
    mobile: 10,
  },
  viewport: {
    once: true,
    margin: '-80px',
  },
} as const

export const motionTransition = {
  ease: motionTokens.ease,
  fast: { duration: motionTokens.duration.fast, ease: motionTokens.ease },
  base: { duration: motionTokens.duration.base, ease: motionTokens.ease },
  slow: { duration: motionTokens.duration.slow, ease: motionTokens.ease },
} as const
