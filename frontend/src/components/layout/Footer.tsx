import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowUp, FaEnvelope, FaGithub, FaWhatsapp } from 'react-icons/fa6'
import { useSiteData } from '@/contexts/SiteDataContext'
import { getSocialIcon } from '@/utils/socialIcons'
import { getWhatsAppUrl } from '@/utils/whatsapp'
import { PROFILE } from '@/content/profile'
import { getPublicSummary, trackEvent, type PublicAnalyticsSummary } from '@/services/analytics'

const NAV_LINKS = [
  { to: '/#about', label: 'About' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/#services', label: 'Services' },
  { to: '/#contact', label: 'Contact' },
  { to: '/cv', label: 'Printable CV' },
]

const numberFormat = new Intl.NumberFormat('en')

function VisitorCounter() {
  const [summary, setSummary] = useState<PublicAnalyticsSummary | null>(null)

  useEffect(() => {
    let cancelled = false
    // Low priority: load after the page has settled; failures are silent.
    const handle = window.setTimeout(() => {
      getPublicSummary()
        .then((data) => !cancelled && setSummary(data))
        .catch(() => undefined)
    }, 1200)
    return () => {
      cancelled = true
      window.clearTimeout(handle)
    }
  }, [])

  if (!summary || summary.total_visits === 0) return null

  return (
    <p className="inline-flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-neutral-500" aria-label="Site visit statistics">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
      <span>{numberFormat.format(summary.total_visits)} visits</span>
      <span aria-hidden className="text-neutral-700">·</span>
      <span>{numberFormat.format(summary.unique_visitors)} unique visitors</span>
    </p>
  )
}

export default function Footer() {
  const { settings, socialLinks } = useSiteData()
  const year = new Date().getFullYear()
  const whatsappUrl = getWhatsAppUrl(socialLinks, settings)
  const extraSocials = socialLinks.filter((link) => !['whatsapp', 'github'].includes(link.platform.trim().toLowerCase()))

  return (
    <footer className="safe-bottom relative isolate overflow-hidden bg-neutral-950 text-neutral-300">
      <div aria-hidden className="dot-grid-light absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="safe-left safe-right mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_.7fr_.9fr]">
          <div>
            <p className="text-xl font-semibold tracking-[-0.03em] text-white">{PROFILE.name}</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-neutral-400">{PROFILE.title}</p>
            <p className="mt-1 text-sm text-neutral-500">{PROFILE.location}</p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-neutral-500">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-neutral-300 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-neutral-500">Contact</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={`mailto:${PROFILE.email}`} onClick={() => trackEvent('email_click', 'footer')} className="inline-flex items-center gap-2.5 text-neutral-300 transition-colors hover:text-white">
                  <FaEnvelope size={13} className="text-neutral-500" /> {PROFILE.email}
                </a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click', 'footer')} className="inline-flex items-center gap-2.5 text-neutral-300 transition-colors hover:text-white">
                  <FaWhatsapp size={14} className="text-neutral-500" /> {PROFILE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" onClick={() => trackEvent('github_click', 'footer')} className="inline-flex items-center gap-2.5 text-neutral-300 transition-colors hover:text-white">
                  <FaGithub size={14} className="text-neutral-500" /> github.com/{PROFILE.githubHandle}
                </a>
              </li>
            </ul>
            {extraSocials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {extraSocials.map((link) => {
                  const Icon = getSocialIcon(link.platform)
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={link.platform}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-neutral-400 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <Icon size={15} />
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-neutral-500 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <p>&copy; {year} {PROFILE.name} · ProjectWorldTZ</p>
            <VisitorCounter />
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
          >
            Back to top <FaArrowUp size={11} />
          </button>
        </div>
      </div>
    </footer>
  )
}
