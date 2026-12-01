import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { FaArrowDown, FaArrowRight, FaBars, FaWhatsapp, FaXmark } from 'react-icons/fa6'
import CvDownloadButton from '@/components/cv/CvDownloadButton'
import { useActiveSection } from '@/hooks/useSiteTracking'
import { useSiteData } from '@/contexts/SiteDataContext'
import { PROFILE } from '@/content/profile'
import { EASE_OUT } from '@/design/motion'
import { trackEvent } from '@/services/analytics'
import { getWhatsAppUrl } from '@/utils/whatsapp'

/** Same order as the story on the homepage. */
const NAV_LINKS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/#about' },
  { id: 'skills', label: 'Skills', to: '/#skills' },
  { id: 'experience', label: 'Experience', to: '/#experience' },
  { id: 'projects', label: 'Projects', to: '/#projects' },
  { id: 'services', label: 'Services', to: '/#services' },
  { id: 'contact', label: 'Contact', to: '/#contact' },
]

const SECTION_IDS = NAV_LINKS.map((link) => link.id)

/** Maps standalone routes onto the matching navigation item. */
function activeForPath(pathname: string): string | null {
  if (pathname.startsWith('/projects')) return 'projects'
  if (pathname.startsWith('/about')) return 'about'
  if (pathname.startsWith('/services')) return 'services'
  if (pathname.startsWith('/contact')) return 'contact'
  return null
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()
  const { settings, socialLinks } = useSiteData()
  const whatsappUrl = getWhatsAppUrl(socialLinks, settings)
  const isHome = pathname === '/'
  const spied = useActiveSection(SECTION_IDS, isHome)
  const active = isHome ? spied ?? 'home' : activeForPath(pathname)

  // Reading progress for the whole page.
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.2 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setIsOpen(false), [pathname, hash])

  // Lock background scroll and allow Escape to close the mobile menu.
  useEffect(() => {
    if (!isOpen) return
    document.documentElement.classList.add('scroll-locked')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('scroll-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen])

  const handleClick = (to: string) => {
    setIsOpen(false)
    // Re-clicking the current hash link should still scroll.
    if (isHome) {
      const id = to.split('#')[1]
      const target = id ? document.getElementById(id) : null
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else if (to === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header className="safe-top sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-[#f7f7f5] via-[#f7f7f5]/80 to-transparent transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
      />
      <nav
        aria-label="Main"
        className={`safe-left safe-right glass relative mx-auto flex max-w-6xl items-center justify-between gap-3 overflow-hidden rounded-full border py-1.5 pl-2 pr-1.5 transition-shadow duration-500 ${
          scrolled ? 'border-neutral-900/10 shadow-[0_12px_40px_-12px_rgba(15,23,42,.18)]' : 'border-neutral-900/[0.06] shadow-[0_1px_2px_rgba(15,23,42,.04)]'
        }`}
      >
        {/* Scroll progress indicator */}
        <motion.span aria-hidden style={{ scaleX: progress }} className="absolute inset-x-6 bottom-0 h-[2px] origin-left rounded-full bg-indigo-500/80" />

        <Link to="/" onClick={() => handleClick('/')} className="group flex min-w-0 items-center gap-2.5 rounded-full pr-2" aria-label={`${PROFILE.name} — home`}>
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-slate-950 ring-1 ring-neutral-900/10 transition-transform duration-300 group-hover:scale-105">
            <img src="/branding/projectworldtz-mark.webp" alt="" width="256" height="256" decoding="async" fetchPriority="high" className="h-full w-full object-cover" />
          </span>
          <span className="min-w-0 leading-none">
            <span className="block whitespace-nowrap text-[0.98rem] font-semibold tracking-[-0.03em] text-neutral-950">{PROFILE.shortName}</span>
            <span className="mt-1 block whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.14em] text-neutral-400">ProjectWorldTZ</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 rounded-full bg-neutral-900/[0.04] p-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <Link to={link.to} onClick={() => handleClick(link.to)} aria-current={isActive ? 'location' : undefined} className="relative block rounded-full px-3.5 py-2 text-sm font-medium">
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(15,23,42,.12)] ring-1 ring-neutral-900/5"
                    />
                  )}
                  <span className={`relative transition-colors ${isActive ? 'text-neutral-950' : 'text-neutral-500 hover:text-neutral-950'}`}>{link.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <span className="hidden sm:inline-flex">
            <CvDownloadButton variant="compact" source="navbar" />
          </span>
          {/* Mobile: CV stays one tap away without crowding the bar */}
          <a
            href={PROFILE.cvPdfUrl}
            download={PROFILE.cvPdfFileName}
            onClick={() => trackEvent('cv_download', 'navbar-mobile')}
            aria-label="Download CV (PDF)"
            className="flex h-11 items-center gap-1.5 rounded-full bg-neutral-950 px-3.5 text-xs font-semibold text-white sm:hidden"
          >
            CV <FaArrowDown size={10} />
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-900/[0.05] text-neutral-700 transition-colors hover:bg-neutral-900/10 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={isOpen ? 'close' : 'open'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                {isOpen ? <FaXmark size={17} /> : <FaBars size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 -z-10 bg-neutral-950/20 backdrop-blur-[2px] lg:hidden"
            />
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="glass mx-auto mt-2 max-h-[calc(100svh-6rem)] max-w-6xl origin-top overflow-y-auto rounded-3xl border border-neutral-900/10 p-2 shadow-[0_24px_60px_-20px_rgba(15,23,42,.35)] lg:hidden"
            >
              <motion.ul initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.035, delayChildren: 0.05 } } }}>
                {NAV_LINKS.map((link, i) => (
                  <motion.li key={link.id} variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: EASE_OUT } } }}>
                    <Link
                      to={link.to}
                      onClick={() => handleClick(link.to)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-colors ${
                        active === link.id ? 'bg-neutral-950 text-white' : 'text-neutral-700 hover:bg-neutral-900/5'
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className={`font-mono text-[0.65rem] ${active === link.id ? 'text-neutral-400' : 'text-neutral-400'}`}>{String(i + 1).padStart(2, '0')}</span>
                        {link.label}
                      </span>
                      <FaArrowRight size={11} className="opacity-50" />
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <CvDownloadButton source="mobile-menu" className="rounded-2xl" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('whatsapp_click', 'mobile-menu')}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-neutral-900/10 bg-white px-4 py-3 text-sm font-semibold text-neutral-900"
                >
                  <FaWhatsapp size={15} className="text-[#25D366]" /> WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
