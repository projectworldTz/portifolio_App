import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

/** True only for devices with a precise pointer that can hover (mouse/trackpad). */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return fine
}

/** Pointer effects are only enabled on fine pointers and when motion is allowed. */
export function useRichPointer(): boolean {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  return fine && !reduce
}

interface TiltProps {
  children: ReactNode
  className?: string
  /** Maximum rotation in degrees. Kept small so text stays readable. */
  max?: number
  /** Adds a soft light reflection that follows the pointer. */
  glare?: boolean
}

/**
 * Subtle 3D tilt toward the pointer (desktop only). Values are springs on
 * motion values, so React does not re-render while the pointer moves.
 */
export function Tilt({ children, className = '', max = 5, glare = true }: TiltProps) {
  const enabled = useRichPointer()
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 22 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 22 })
  const glareX = useTransform(px, (v) => `${v * 100}%`)
  const glareY = useTransform(py, (v) => `${v * 100}%`)
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, rgba(255,255,255,.18), transparent 45%)`

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  if (!enabled) return <div className={className}>{children}</div>

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className={`group/tilt relative will-change-transform ${className}`}
    >
      {children}
      {glare && <motion.span aria-hidden style={{ background: glareBg }} className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100" />}
    </motion.div>
  )
}

/**
 * A soft light that follows the cursor inside its parent (desktop only).
 * Place inside a `relative` container; it never captures pointer events.
 */
export function Spotlight({ className = '', color = 'rgba(99,102,241,0.13)', size = 520 }: { className?: string; color?: string; size?: number }) {
  const enabled = useRichPointer()
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const sx = useSpring(x, { stiffness: 120, damping: 24 })
  const sy = useSpring(y, { stiffness: 120, damping: 24 })
  const background = useMotionTemplate`radial-gradient(${size}px circle at ${sx}px ${sy}px, ${color}, transparent 70%)`

  useEffect(() => {
    if (!enabled) return
    const parent = ref.current?.parentElement
    if (!parent) return
    const onMove = (e: globalThis.PointerEvent) => {
      const rect = parent.getBoundingClientRect()
      x.set(e.clientX - rect.left)
      y.set(e.clientY - rect.top)
    }
    parent.addEventListener('pointermove', onMove)
    return () => parent.removeEventListener('pointermove', onMove)
  }, [enabled, x, y])

  if (!enabled) return null
  return <motion.div ref={ref} aria-hidden style={{ background }} className={`pointer-events-none absolute inset-0 -z-10 ${className}`} />
}

/** Parallax offset (px) that follows the pointer across the window — for floating accents. */
export function usePointerParallax(strength = 12) {
  const enabled = useRichPointer()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 60, damping: 20 })
  const sy = useSpring(y, { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (!enabled) return
    const onMove = (e: globalThis.PointerEvent) => {
      x.set(((e.clientX / window.innerWidth) - 0.5) * strength * 2)
      y.set(((e.clientY / window.innerHeight) - 0.5) * strength * 2)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled, strength, x, y])

  return { x: sx, y: sy }
}
