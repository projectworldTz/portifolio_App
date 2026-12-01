import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight, FaGithub, FaLocationDot, FaGraduationCap, FaWhatsapp, FaEnvelope } from 'react-icons/fa6'
import Container from '@/components/common/Container'
import CvDownloadButton from '@/components/cv/CvDownloadButton'
import { useSiteData } from '@/contexts/SiteDataContext'
import { PROFILE, EDUCATION } from '@/content/profile'
import { trackEvent } from '@/services/analytics'
import { getWhatsAppUrl } from '@/utils/whatsapp'

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const { settings, socialLinks } = useSiteData()
  const whatsappUrl = getWhatsAppUrl(socialLinks, settings)

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate scroll-mt-24 overflow-hidden pb-20 pt-10 sm:pb-28 sm:pt-16">
      <div aria-hidden className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]" />

      <Container className="grid items-center gap-12 lg:grid-cols-[1.25fr_.75fr] lg:gap-16">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-600">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/15 bg-emerald-50 px-3 py-1 font-medium text-emerald-800">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-500" /> Open to roles & projects
            </span>
            <span className="inline-flex items-center gap-1.5"><FaLocationDot size={12} className="text-neutral-400" /> {PROFILE.location}</span>
          </div>

          <p className="mt-8 text-lg font-medium text-neutral-950 sm:text-xl">{PROFILE.name}</p>
          <p className="mt-1 text-sm text-neutral-500 sm:text-base">
            {PROFILE.titleParts.map((part, i) => (
              <span key={part}>
                {i > 0 && <span aria-hidden className="mx-2 text-neutral-300">/</span>}
                {part}
              </span>
            ))}
          </p>

          <h1 id="hero-title" className="mt-6 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.055em] text-neutral-950 sm:text-6xl lg:text-[4.4rem]">
            Building practical software that solves <span className="text-indigo-600">real business problems.</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-8 text-neutral-600">{PROFILE.intro}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <CvDownloadButton source="hero" />
            <Link
              to="/#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-neutral-900/10 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 shadow-[0_1px_2px_rgba(15,23,42,.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-900/25"
            >
              View projects <FaArrowRight size={11} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/#contact"
              onClick={() => trackEvent('contact_click', 'hero')}
              className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-900/5 hover:text-neutral-950"
            >
              Contact me
            </Link>
          </div>

          <ul aria-label="Core capabilities" className="mt-10 flex flex-wrap gap-2 border-t border-neutral-900/[0.08] pt-6">
            {PROFILE.capabilities.map((capability) => (
              <li key={capability} className="rounded-md border border-neutral-900/[0.08] bg-white/70 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-neutral-600">
                {capability}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.aside
          aria-label="Profile summary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="surface overflow-hidden rounded-[1.75rem] p-2">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.35rem] bg-neutral-100">
              {settings?.photo ? (
                <img
                  src={settings.photo}
                  alt={`Portrait of ${PROFILE.name}`}
                  width="420"
                  height="462"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-neutral-100 to-neutral-200/70">
                  <span className="flex h-28 w-28 items-center justify-center rounded-full bg-neutral-950 text-4xl font-semibold tracking-[-0.04em] text-white">
                    {PROFILE.initials}
                  </span>
                  <span className="mt-4 text-sm font-medium text-neutral-500">{PROFILE.name}</span>
                </div>
              )}
            </div>
            <dl className="grid grid-cols-1 divide-y divide-neutral-900/[0.06] px-3 pb-2 pt-3 text-sm">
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
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click', 'hero')} aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-900/10 text-neutral-600 transition-colors hover:border-neutral-900/25 hover:text-neutral-950">
                    <FaWhatsapp size={15} />
                  </a>
                  <a href={`mailto:${PROFILE.email}`} onClick={() => trackEvent('email_click', 'hero')} aria-label="Email" className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-900/10 text-neutral-600 transition-colors hover:border-neutral-900/25 hover:text-neutral-950">
                    <FaEnvelope size={14} />
                  </a>
                  <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('github_click', 'hero')} aria-label="GitHub" className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-900/10 text-neutral-600 transition-colors hover:border-neutral-900/25 hover:text-neutral-950">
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
