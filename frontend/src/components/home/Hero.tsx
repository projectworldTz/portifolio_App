import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FaArrowRight, FaGithub, FaLocationDot, FaGraduationCap, FaWhatsapp, FaEnvelope, FaLayerGroup, FaChalkboardUser } from 'react-icons/fa6'
import Container from '@/components/common/Container'
import CvDownloadButton from '@/components/cv/CvDownloadButton'
import { WordReveal } from '@/components/motion/Reveal'
import { Spotlight, Tilt, usePointerParallax } from '@/components/motion/Interactive'
import { useSiteData } from '@/contexts/SiteDataContext'
import { PROFILE, EDUCATION, INDUSTRIES_SERVED, TEACHING_SINCE } from '@/content/profile'
import { DURATION, EASE_OUT } from '@/design/motion'
import { trackEvent } from '@/services/analytics'
import { getWhatsAppUrl } from '@/utils/whatsapp'

const enter = (delay: number, y = 14) => ({
  initial: { opacity: 0, y },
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
    <div className={`flex h-full w-full items-center justify-center ${size === 'lg' ? 'bg-gradient-to-br from-neutral-100 via-neutral-50 to-indigo-100/60' : 'bg-neutral-950'}`}>
      <span
        className={
          size === 'lg'
            ? 'flex h-28 w-28 items-center justify-center rounded-full bg-neutral-950 text-4xl font-semibold tracking-[-0.04em] text-white shadow-[0_20px_50px_-15px_rgba(15,23,42,.6)]'
            : 'text-lg font-semibold text-white'
        }
      >
        {PROFILE.initials}
      </span>
    </div>
  )
}

/** Floating fact chip beside the portrait (desktop). Only verified facts. */
function FactChip({ icon: Icon, title, text, className, delay }: { icon: typeof FaLayerGroup; title: string; text: string; className: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 180, damping: 18, delay }}
      className={`absolute z-30 ${className}`}
    >
      <div className="float-y-slow glass flex items-center gap-3 rounded-2xl border border-neutral-900/[0.08] px-3.5 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,.35)]">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <Icon size={13} />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold text-neutral-950">{title}</span>
          <span className="block text-[0.7rem] text-neutral-500">{text}</span>
        </span>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const { settings, socialLinks } = useSiteData()
  const whatsappUrl = getWhatsAppUrl(socialLinks, settings)
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -30])
  const accents = usePointerParallax(14)
  const accentsFar = usePointerParallax(26)

  return (
    <section ref={sectionRef} id="home" aria-labelledby="hero-title" className="relative isolate scroll-mt-24 overflow-hidden pb-16 pt-8 sm:pb-28 sm:pt-16">
      {/* Layered background: ambient light, dot grid, cursor spotlight, geometric accents */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div className="ambient-a absolute -left-24 -top-32 h-[30rem] w-[30rem] rounded-full bg-indigo-300/25 blur-3xl" />
        <div className="ambient-b absolute -right-20 top-10 h-[26rem] w-[26rem] rounded-full bg-sky-200/35 blur-3xl" />
      </div>
      <div aria-hidden className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]" />
      <Spotlight />
      <motion.div aria-hidden style={{ x: accents.x, y: accents.y }} className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        <span className="float-y absolute left-[46%] top-24 h-10 w-10 rounded-full border border-indigo-300/60" />
        <span className="spin-slow absolute left-[8%] top-[72%] h-6 w-6 rotate-12 rounded-md border border-sky-300/70" />
      </motion.div>
      <motion.div aria-hidden style={{ x: accentsFar.x, y: accentsFar.y }} className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        <span className="float-y-slow absolute right-[6%] top-[12%] text-2xl font-light text-indigo-300/80">+</span>
        <span className="float-y absolute left-[52%] top-[78%] h-2 w-2 rounded-full bg-indigo-400/60" />
      </motion.div>

      <Container className="grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-14">
        <motion.div style={{ y: contentY }} className="min-w-0">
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
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/15 bg-emerald-50/80 px-3 py-1 font-medium text-emerald-800 backdrop-blur">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-500" /> Open to roles & projects
            </span>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <FaLocationDot size={12} className="text-neutral-400" /> {PROFILE.location}
            </span>
          </motion.div>

          {/* Name entrance: soft blur-to-sharp with a short underline draw */}
          <motion.p
            initial={{ opacity: 0, filter: 'blur(8px)', y: 8 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: DURATION.slow, delay: 0.1, ease: EASE_OUT }}
            className="relative mt-8 hidden w-fit text-xl font-medium tracking-[-0.02em] text-neutral-950 lg:block"
          >
            {PROFILE.name}
            <motion.span
              aria-hidden
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EASE_OUT }}
              className="absolute -bottom-1 left-0 h-px w-full origin-left bg-gradient-to-r from-indigo-500 to-transparent"
            />
          </motion.p>
          <motion.p {...enter(0.18)} className="mt-5 text-sm text-neutral-500 sm:text-base lg:mt-3">
            {PROFILE.titleParts.map((part, i) => (
              <span key={part}>
                {i > 0 && <span aria-hidden className="mx-2 text-neutral-300">/</span>}
                {part}
                {i < PROFILE.titleParts.length - 1 && ' '}
              </span>
            ))}
          </motion.p>

          <h1 id="hero-title" className="mt-5 text-balance text-[2.35rem] font-semibold leading-[1.04] tracking-[-0.055em] text-neutral-950 sm:mt-6 sm:text-6xl lg:text-[4.3rem] lg:leading-[1.02]">
            <WordReveal text="Building practical software that solves real business problems." highlight="real business problems." delay={0.22} />
          </h1>

          <motion.p {...enter(0.55)} className="mt-6 max-w-xl text-pretty text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
            {PROFILE.intro}
          </motion.p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-9 sm:flex sm:flex-wrap">
            <motion.div {...enter(0.65)} className="col-span-2 sm:col-span-1">
              <CvDownloadButton source="hero" className="w-full sm:w-auto" />
            </motion.div>
            <motion.div {...enter(0.72)}>
              <Link to="/#projects" className="btn btn-secondary w-full px-5 py-3 sm:px-6">
                View projects <FaArrowRight size={11} className="btn-arrow btn-arrow-right" />
              </Link>
            </motion.div>
            <motion.div {...enter(0.79)}>
              <Link to="/#contact" onClick={() => trackEvent('contact_click', 'hero')} className="btn btn-ghost w-full px-5 py-3">
                Contact me <FaArrowRight size={11} className="btn-arrow btn-arrow-right opacity-60" />
              </Link>
            </motion.div>
          </div>

          <motion.ul
            aria-label="Core capabilities"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.9 } } }}
            className="mt-10 flex flex-wrap gap-2 border-t border-neutral-900/[0.08] pt-6"
          >
            {PROFILE.capabilities.map((capability) => (
              <motion.li
                key={capability}
                variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } } }}
                className="rounded-md border border-neutral-900/[0.08] bg-white/70 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-neutral-600 backdrop-blur transition-colors hover:border-indigo-200 hover:text-indigo-700"
              >
                {capability}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.aside
          aria-label="Profile summary"
          initial={{ opacity: 0, clipPath: 'inset(8% 8% 8% 8% round 28px)', scale: 0.96 }}
          animate={{ opacity: 1, clipPath: 'inset(-20% -20% -20% -20% round 28px)', scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT }}
          className="relative hidden lg:block"
        >
          <Tilt max={4} className="rounded-[1.75rem]">
            <div className="surface overflow-hidden rounded-[1.75rem] p-2">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-[1.35rem] bg-neutral-100">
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
                    {[
                      { href: whatsappUrl, label: 'WhatsApp', icon: FaWhatsapp, event: 'whatsapp_click' as const, external: true },
                      { href: `mailto:${PROFILE.email}`, label: 'Email', icon: FaEnvelope, event: 'email_click' as const, external: false },
                      { href: PROFILE.githubUrl, label: 'GitHub', icon: FaGithub, event: 'github_click' as const, external: true },
                    ].map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noreferrer' : undefined}
                        onClick={() => trackEvent(item.event, 'hero')}
                        aria-label={item.label}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-900/10 text-neutral-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95"
                      >
                        <item.icon size={14} />
                      </a>
                    ))}
                  </dd>
                  <dd className="font-mono text-[0.7rem] text-neutral-400">{PROFILE.portfolioDisplay}</dd>
                </div>
              </dl>
            </div>
          </Tilt>

          <FactChip icon={FaLayerGroup} title={`${INDUSTRIES_SERVED.length} industries`} text="Business systems delivered" className="-left-10 top-10" delay={1.0} />
          <FactChip icon={FaChalkboardUser} title={`Trainer since ${TEACHING_SINCE.getFullYear()}`} text="PHP · Laravel · Excel · Power BI" className="-right-6 top-[46%]" delay={1.15} />
        </motion.aside>
      </Container>
    </section>
  )
}
