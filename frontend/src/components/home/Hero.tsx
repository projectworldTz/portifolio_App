import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FaArrowRight, FaGithub, FaLocationDot, FaGraduationCap, FaWhatsapp, FaEnvelope } from 'react-icons/fa6'
import Container from '@/components/common/Container'
import CvDownloadButton from '@/components/cv/CvDownloadButton'
import { WordReveal } from '@/components/motion/Reveal'
import { useSiteData } from '@/contexts/SiteDataContext'
import { PROFILE, EDUCATION } from '@/content/profile'
import { DURATION, EASE_OUT } from '@/design/motion'
import { trackEvent } from '@/services/analytics'
import { getWhatsAppUrl } from '@/utils/whatsapp'

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: DURATION.base, delay, ease: EASE_OUT },
})

function Portrait({ photo, size }: { photo?: string | null; size: 'sm' | 'lg' }) {
  if (photo) {
    return (
      <img
        src={photo}
        alt={`Portrait of ${PROFILE.name}`}
        width={size === 'lg' ? 420 : 64}
        height={size === 'lg' ? 462 : 64}
        fetchPriority={size === 'lg' ? 'high' : 'auto'}
        decoding="async"
        className="h-full w-full object-cover"
      />
    )
  }
  return (
    <div className={`flex h-full w-full items-center justify-center ${size === 'lg' ? 'bg-gradient-to-b from-neutral-100 to-neutral-200/70' : 'bg-neutral-950'}`}>
      <span
        className={
          size === 'lg'
            ? 'flex h-28 w-28 items-center justify-center rounded-full bg-neutral-950 text-4xl font-semibold tracking-[-0.04em] text-white'
            : 'text-lg font-semibold text-white'
        }
      >
        {PROFILE.initials}
      </span>
    </div>
  )
}

export default function Hero() {
  const { settings, socialLinks } = useSiteData()
  const whatsappUrl = getWhatsAppUrl(socialLinks, settings)
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  // Gentle parallax: the portrait drifts slower than the page as you scroll away.
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 60])

  return (
    <section ref={sectionRef} id="home" aria-labelledby="hero-title" className="relative isolate scroll-mt-20 overflow-hidden pb-16 pt-8 sm:pb-28 sm:pt-16">
      <div aria-hidden className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]" />

      <Container className="grid items-center gap-12 lg:grid-cols-[1.25fr_.75fr] lg:gap-16">
        <div className="min-w-0">
          {/* Mobile identity row — a deliberate compact header instead of a shrunken photo card */}
          <motion.div {...enter(0)} className="flex items-center gap-4 lg:hidden">
            <span className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-neutral-900/10">
              <Portrait photo={settings?.photo} size="sm" />
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-neutral-950">{PROFILE.name}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm text-neutral-500">
                <FaLocationDot size={11} className="text-neutral-400" /> {PROFILE.location}
              </p>
            </div>
          </motion.div>

          <motion.div {...enter(0.05)} className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-600 lg:mt-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/15 bg-emerald-50 px-3 py-1 font-medium text-emerald-800">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-500" /> Open to roles & projects
            </span>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <FaLocationDot size={12} className="text-neutral-400" /> {PROFILE.location}
            </span>
          </motion.div>

          <motion.p {...enter(0.1)} className="mt-8 hidden text-xl font-medium text-neutral-950 lg:block">
            {PROFILE.name}
          </motion.p>
          <motion.p {...enter(0.12)} className="mt-5 text-sm text-neutral-500 sm:text-base lg:mt-1">
            {PROFILE.titleParts.map((part, i) => (
              <span key={part}>
                {i > 0 && <span aria-hidden className="mx-2 text-neutral-300">/</span>}
                {part}
                {i < PROFILE.titleParts.length - 1 && ' '}
              </span>
            ))}
          </motion.p>

          <h1 id="hero-title" className="mt-5 text-balance text-[2.35rem] font-semibold leading-[1.04] tracking-[-0.055em] text-neutral-950 sm:mt-6 sm:text-6xl lg:text-[4.4rem] lg:leading-[1.02]">
            <WordReveal text="Building practical software that solves real business problems." highlight="real business problems." delay={0.15} />
          </h1>

          <motion.p {...enter(0.45)} className="mt-6 max-w-xl text-pretty text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
            {PROFILE.intro}
          </motion.p>

          <motion.div {...enter(0.55)} className="mt-8 grid grid-cols-2 gap-3 sm:mt-9 sm:flex sm:flex-wrap">
            <CvDownloadButton source="hero" className="col-span-2 sm:col-span-1" />
            <Link
              to="/#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-neutral-900/10 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 shadow-[0_1px_2px_rgba(15,23,42,.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-900/25 sm:px-6"
            >
              View projects <FaArrowRight size={11} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/#contact"
              onClick={() => trackEvent('contact_click', 'hero')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-5 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-900/5 hover:text-neutral-950"
            >
              Contact me
            </Link>
          </motion.div>

          <motion.ul {...enter(0.65)} aria-label="Core capabilities" className="mt-10 flex flex-wrap gap-2 border-t border-neutral-900/[0.08] pt-6">
            {PROFILE.capabilities.map((capability) => (
              <li key={capability} className="rounded-md border border-neutral-900/[0.08] bg-white/70 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-neutral-600">
                {capability}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.aside
          aria-label="Profile summary"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: DURATION.slow, delay: 0.2, ease: EASE_OUT }}
          className="hidden lg:block"
        >
          <div className="surface overflow-hidden rounded-[1.75rem] p-2">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.35rem] bg-neutral-100">
              <motion.div style={{ y: portraitY }} className="absolute inset-x-0 -top-8 bottom-[-2rem]">
                <Portrait photo={settings?.photo} size="lg" />
              </motion.div>
            </div>
            <dl className="divide-y divide-neutral-900/[0.06] px-3 pb-2 pt-3 text-sm">
              <div className="flex items-start gap-3 py-2.5">
                <dt className="sr-only">Education</dt>
                <FaGraduationCap size={15} className="mt-0.5 shrink-0 text-neutral-400" />
                <dd className="text-neutral-700">
                  BSc Business Information Technology
                  <span className="block text-neutral-500">{EDUCATION.institution} · {EDUCATION.year}</span>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="sr-only">Contact</dt>
                <dd className="flex gap-1.5">
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click', 'hero')} aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-900/10 text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-neutral-900/25 hover:text-neutral-950">
                    <FaWhatsapp size={15} />
                  </a>
                  <a href={`mailto:${PROFILE.email}`} onClick={() => trackEvent('email_click', 'hero')} aria-label="Email" className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-900/10 text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-neutral-900/25 hover:text-neutral-950">
                    <FaEnvelope size={14} />
                  </a>
                  <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('github_click', 'hero')} aria-label="GitHub" className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-900/10 text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-neutral-900/25 hover:text-neutral-950">
                    <FaGithub size={15} />
                  </a>
                </dd>
                <dd className="font-mono text-[0.7rem] text-neutral-400">{PROFILE.portfolioDisplay}</dd>
              </div>
            </dl>
          </div>
        </motion.aside>
      </Container>
    </section>
  )
}
