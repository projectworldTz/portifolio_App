import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaArrowDown, FaCheck } from 'react-icons/fa6'
import { PROFILE } from '@/content/profile'
import { trackEvent } from '@/services/analytics'

interface CvDownloadButtonProps {
  variant?: 'primary' | 'secondary' | 'compact' | 'light'
  label?: string
  className?: string
  source?: string
}

const VARIANTS = {
  primary: 'btn btn-primary px-6 py-3',
  secondary: 'btn btn-secondary px-6 py-3',
  compact: 'btn btn-primary py-2.5 pl-4 pr-3.5',
  // White button for dark (navy) backgrounds
  light: 'btn bg-white px-6 py-3 text-slate-900 shadow-[0_10px_30px_-12px_rgba(0,0,0,.6)] hover:bg-indigo-50',
}

type State = 'idle' | 'loading' | 'done'

/**
 * Direct PDF download of the CV with tracking and visible feedback:
 * "Downloading…" while the browser starts the download, then "Downloaded ✓".
 */
export default function CvDownloadButton({ variant = 'primary', label = 'Download CV', className = '', source }: CvDownloadButtonProps) {
  const [state, setState] = useState<State>('idle')
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  const onClick = () => {
    trackEvent('cv_download', source)
    setState('loading')
    timers.current.push(window.setTimeout(() => setState('done'), 700))
    timers.current.push(window.setTimeout(() => setState('idle'), 2600))
  }

  const text = state === 'loading' ? 'Downloading…' : state === 'done' ? 'Downloaded' : label

  return (
    <a
      href={PROFILE.cvPdfUrl}
      download={PROFILE.cvPdfFileName}
      onClick={onClick}
      aria-live="polite"
      className={`${VARIANTS[variant]} ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="inline-flex items-center gap-2"
        >
          {text}
          {state === 'idle' && <FaArrowDown size={11} className="btn-arrow btn-arrow-down" />}
          {state === 'loading' && <span aria-hidden className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />}
          {state === 'done' && <FaCheck size={11} className="text-emerald-400" />}
        </motion.span>
      </AnimatePresence>
    </a>
  )
}
