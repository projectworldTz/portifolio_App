import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { FaArrowUp, FaWhatsapp } from 'react-icons/fa6'
import { useSiteData } from '@/contexts/SiteDataContext'
import { getWhatsAppUrl } from '@/utils/whatsapp'
import { trackEvent } from '@/services/analytics'
import { EASE_OUT } from '@/design/motion'

const RING = 2 * Math.PI * 20

/**
 * Floating actions (bottom-right): WhatsApp chat, plus a back-to-top button
 * that appears after scrolling and shows reading progress as a ring.
 */
export default function WhatsAppButton() {
  const { settings, socialLinks } = useSiteData()
  const url = getWhatsAppUrl(socialLinks, settings)
  const { scrollYProgress } = useScroll()
  const dashOffset = useTransform(scrollYProgress, (value) => RING * (1 - value))
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 0.9)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="safe-bottom safe-right fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7 print:hidden">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            key="top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            title="Back to top"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white text-neutral-800 shadow-[0_10px_30px_-10px_rgba(15,23,42,.35)] ring-1 ring-neutral-900/10"
          >
            <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
              <circle cx="24" cy="24" r="20" fill="none" stroke="#e5e5e5" strokeWidth="2" />
              <motion.circle cx="24" cy="24" r="20" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeDasharray={RING} style={{ strokeDashoffset: dashOffset }} />
            </svg>
            <FaArrowUp size={13} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with me on WhatsApp"
        title="Chat on WhatsApp"
        onClick={() => trackEvent('whatsapp_click', 'floating-button')}
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.8 }}
        className="group flex h-14 items-center rounded-full bg-[#25D366] px-4 text-white shadow-[0_14px_38px_rgba(37,211,102,.35)]"
      >
        <FaWhatsapp size={25} />
        <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-32 group-hover:opacity-100">Chat with me</span>
      </motion.a>
    </div>
  )
}
