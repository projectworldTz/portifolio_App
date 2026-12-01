import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaChevronLeft, FaChevronRight, FaXmark } from 'react-icons/fa6'

interface LightboxImage {
  url: string
  alt: string
}

interface ImageLightboxProps {
  images: LightboxImage[]
  index: number | null
  onChange: (index: number | null) => void
}

/** Accessible full-screen screenshot viewer: arrows / Escape on keyboard, focus kept inside. */
export default function ImageLightbox({ images, index, onChange }: ImageLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  const current = open ? images[index] : null

  useEffect(() => {
    if (!open) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      if (e.key === 'ArrowRight') onChange(((index ?? 0) + 1) % images.length)
      if (e.key === 'ArrowLeft') onChange(((index ?? 0) - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [open, index, images.length, onChange])

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-950/90 p-4 backdrop-blur-sm sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onChange(null)}
        >
          <motion.img
            key={current.url}
            src={current.url}
            alt={current.alt}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="max-h-full max-w-full rounded-xl bg-white object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button ref={closeRef} type="button" onClick={() => onChange(null)} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <FaXmark size={18} />
          </button>
          {images.length > 1 && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); onChange(((index ?? 0) - 1 + images.length) % images.length) }} aria-label="Previous screenshot" className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <FaChevronLeft size={15} />
              </button>
              <button type="button" onClick={(e) => { e.stopPropagation(); onChange(((index ?? 0) + 1) % images.length) }} aria-label="Next screenshot" className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <FaChevronRight size={15} />
              </button>
              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs text-white/70">
                {(index ?? 0) + 1} / {images.length}
              </p>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
