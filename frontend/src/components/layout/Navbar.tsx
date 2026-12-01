import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FaArrowRight, FaBars, FaXmark } from 'react-icons/fa6'
import CvDownloadButton from '@/components/cv/CvDownloadButton'
import { useActiveSection } from '@/hooks/useSiteTracking'
import { PROFILE } from '@/content/profile'

const NAV_LINKS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/#about' },
  { id: 'experience', label: 'Experience', to: '/#experience' },
  { id: 'skills', label: 'Skills', to: '/#skills' },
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
  const isHome = pathname === '/'
  const spied = useActiveSection(SECTION_IDS, isHome)
  const active = isHome ? spied ?? 'home' : activeForPath(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setIsOpen(false), [pathname, hash])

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
      <nav
        aria-label="Main"
        className={`safe-left safe-right glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border py-1.5 pl-2 pr-1.5 transition-shadow duration-500 ${
          scrolled
            ? 'border-neutral-900/10 shadow-[0_12px_40px_-12px_rgba(15,23,42,.18)]'
            : 'border-neutral-900/[0.06] shadow-[0_1px_2px_rgba(15,23,42,.04)]'
        }`}
      >
        <Link to="/" onClick={() => handleClick('/')} className="group flex min-w-0 items-center gap-2.5 rounded-full pr-2" aria-label={`${PROFILE.name} — home`}>
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-slate-950 ring-1 ring-neutral-900/10">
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
                <Link
                  to={link.to}
                  onClick={() => handleClick(link.to)}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative block rounded-full px-3.5 py-2 text-sm font-medium"
                >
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
          <CvDownloadButton variant="compact" source="navbar" className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-900/[0.05] text-neutral-700 transition-colors hover:bg-neutral-900/10 lg:hidden"
          >
            {isOpen ? <FaXmark size={17} /> : <FaBars size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto mt-2 max-w-6xl origin-top overflow-hidden rounded-3xl border border-neutral-900/10 p-2 shadow-[0_24px_60px_-20px_rgba(15,23,42,.3)] lg:hidden"
          >
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.to}
                    onClick={() => handleClick(link.to)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                      active === link.id ? 'bg-neutral-950 text-white' : 'text-neutral-700 hover:bg-neutral-900/5'
                    }`}
                  >
                    {link.label}
                    <FaArrowRight size={11} className="opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
            <CvDownloadButton source="mobile-menu" className="mt-2 w-full rounded-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
