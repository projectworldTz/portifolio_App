import { useEffect, useRef, useState, type ReactNode } from 'react'
import { animate, motion, useInView, useReducedMotion, type Variants } from 'framer-motion'
import { DURATION, EASE_OUT, REVEAL_DISTANCE, STAGGER, VIEWPORT } from '@/design/motion'

type Tag = 'div' | 'section' | 'article' | 'li' | 'ul' | 'ol' | 'dl' | 'header' | 'p' | 'span'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  /** Direction the content arrives from. */
  from?: 'bottom' | 'left' | 'right' | 'none'
  as?: Tag
  id?: string
}

const offset = (from: RevealProps['from']) => {
  if (from === 'left') return { x: -REVEAL_DISTANCE, y: 0 }
  if (from === 'right') return { x: REVEAL_DISTANCE, y: 0 }
  if (from === 'none') return { x: 0, y: 0 }
  return { x: 0, y: REVEAL_DISTANCE }
}

/** Fades and slides content in once, when it scrolls into view. */
export function Reveal({ children, className, delay = 0, from = 'bottom', as = 'div', id }: RevealProps) {
  const Component = motion[as]
  return (
    <Component
      id={id}
      className={className}
      initial={{ opacity: 0, ...offset(from) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.base, delay, ease: EASE_OUT }}
    >
      {children}
    </Component>
  )
}

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER } },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: REVEAL_DISTANCE },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE_OUT } },
}

/** Container whose `StaggerItem` children reveal one after another. */
export function Stagger({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: Tag }) {
  const Component = motion[as]
  return (
    <Component className={className} initial="hidden" whileInView="visible" viewport={VIEWPORT} variants={containerVariants}>
      {children}
    </Component>
  )
}

export function StaggerItem({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: Tag }) {
  const Component = motion[as]
  return (
    <Component className={className} variants={staggerItem}>
      {children}
    </Component>
  )
}

/**
 * Headline reveal: words rise into place one after another. The full text is
 * always present for screen readers and when motion is reduced.
 */
export function WordReveal({ text, className, delay = 0, highlight }: { text: string; className?: string; delay?: number; highlight?: string }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const highlightWords = new Set((highlight ?? '').split(' ').filter(Boolean))

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="inline-block overflow-hidden pb-[0.08em] align-top">
            <motion.span
              className={`inline-block ${highlightWords.has(word) ? 'text-indigo-600' : ''}`}
              initial={reduce ? false : { y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: DURATION.slow, delay: delay + i * 0.045, ease: EASE_OUT }}
            >
              {word}
            </motion.span>
            </span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </span>
  )
}

/** Counts up to `value` once visible. Renders the final value immediately when motion is reduced. */
export function CountUp({ value, suffix = '', className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setDisplay(value)
      return
    }
    const controls = animate(0, value, {
      duration: 1.2,
      ease: EASE_OUT,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    // Safety net: never leave a statistic showing 0 if frames are throttled (background tab, etc.).
    const fallback = window.setTimeout(() => setDisplay(value), 1600)
    return () => {
      controls.stop()
      window.clearTimeout(fallback)
    }
  }, [inView, value, reduce])

  return (
    <span ref={ref} className={className}>
      <span aria-hidden>
        {display}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  )
}

/**
 * Image reveal: the content wipes in from the bottom edge once, when visible.
 * Uses clip-path (no layout shift) and falls back to a plain fade when motion is reduced.
 */
export function ClipReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 }}
      whileInView={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.slow, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}
