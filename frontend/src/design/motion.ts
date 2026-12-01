/**
 * Motion tokens. Every animation on the public site uses these so timing feels
 * consistent. Framer Motion's <MotionConfig reducedMotion="user"> (MainLayout)
 * turns transform animations off for visitors who prefer reduced motion.
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export const DURATION = {
  fast: 0.2,
  base: 0.5,
  slow: 0.8,
} as const

/** Delay between siblings in a staggered group. */
export const STAGGER = 0.07

/** Distance (px) content travels while revealing. Kept small on purpose. */
export const REVEAL_DISTANCE = 18

export const VIEWPORT = { once: true, margin: '-12% 0px -8% 0px' } as const
