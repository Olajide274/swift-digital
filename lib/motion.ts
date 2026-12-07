export const motionTokens = {
  ease: [0.16, 1, 0.3, 1] as const,
  uiEase: [0.4, 0, 0.2, 1] as const,
  duration: {
    fast: 0.3,
    base: 0.9,
    mobile: 0.75,
    slow: 1,
    step: 0.3,
    modal: 0.35,
    heroLine: 1,
  },
  stagger: 0.12,
  mobileStagger: 0.09,
  heroStagger: 0.14,
  heroContentDelay: 0.2,
  revealDistance: {
    desktop: 28,
    mobile: 18,
  },
  viewport: {
    once: true,
    amount: 0.2,
  },
} as const

export const motionTransition = {
  ease: motionTokens.ease,
  uiEase: motionTokens.uiEase,
  fast: { duration: motionTokens.duration.fast, ease: motionTokens.uiEase },
  base: { duration: motionTokens.duration.base, ease: motionTokens.ease },
  mobile: { duration: motionTokens.duration.mobile, ease: motionTokens.ease },
  slow: { duration: motionTokens.duration.slow, ease: motionTokens.ease },
  modal: { duration: motionTokens.duration.modal, ease: motionTokens.uiEase },
} as const
