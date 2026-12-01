import { useState, type FormEvent } from 'react'
import { FaArrowRight, FaArrowUpRightFromSquare, FaEnvelope, FaGithub, FaGlobe, FaLocationDot, FaWhatsapp } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import Section from '@/components/cv/Section'
import CvDownloadButton from '@/components/cv/CvDownloadButton'
import { useSiteData } from '@/contexts/SiteDataContext'
import { useToast } from '@/contexts/ToastContext'
import { submitContactMessage } from '@/services/contact'
import { trackEvent, type AnalyticsEventName } from '@/services/analytics'
import { PROFILE } from '@/content/profile'
import { getWhatsAppUrl } from '@/utils/whatsapp'
import type { ContactMessagePayload } from '@/types'

const EMPTY_FORM: ContactMessagePayload = { name: '', email: '', subject: '', message: '' }

interface Channel {
  icon: IconType
  label: string
  value: string
  href: string
  external?: boolean
  event: AnalyticsEventName
}

const inputClass =
  'w-full rounded-xl border border-neutral-900/10 bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10'

export default function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const { settings, socialLinks } = useSiteData()
  const { showToast } = useToast()
  const [form, setForm] = useState<ContactMessagePayload>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactMessagePayload, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const whatsappUrl = getWhatsAppUrl(socialLinks, settings)

  const channels: Channel[] = [
    { icon: FaEnvelope, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, event: 'email_click' },
    { icon: FaWhatsapp, label: 'WhatsApp', value: PROFILE.phoneDisplay, href: whatsappUrl, external: true, event: 'whatsapp_click' },
    { icon: FaGithub, label: 'GitHub', value: `github.com/${PROFILE.githubHandle}`, href: PROFILE.githubUrl, external: true, event: 'github_click' },
    { icon: FaGlobe, label: 'Portfolio', value: PROFILE.portfolioDisplay, href: PROFILE.portfolioUrl, external: true, event: 'contact_click' },
  ]

  const validate = (): boolean => {
    const next: Partial<Record<keyof ContactMessagePayload, string>> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) next.email = 'Please enter your email address.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (!form.message.trim()) next.message = 'Please write a short message.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setIsSubmitting(true)
    try {
      await submitContactMessage(form)
      trackEvent('contact_submit')
      showToast("Message sent — I'll get back to you soon.", 'success')
      setForm(EMPTY_FORM)
      setSent(true)
    } catch {
      showToast('Something went wrong. Please try again or reach me on WhatsApp.', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const field = (key: keyof ContactMessagePayload) => ({
    id: `contact-${key}`,
    value: form[key] ?? '',
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
    onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }),
  })

  return (
    <Section
      id="contact"
      index={standalone ? undefined : '06'}
      eyebrow="Contact"
      title="Let’s talk about your role, project or training needs."
      intro="Recruiters, clients and collaborators are welcome. WhatsApp is usually the fastest way to reach me."
      tone="muted"
    >
      <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
        <div>
          <ul className="divide-y divide-neutral-900/[0.07] overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-white">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noreferrer' : undefined}
                  onClick={() => trackEvent(channel.event, `contact-${channel.label.toLowerCase()}`)}
                  className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-neutral-50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-900/[0.04] text-neutral-700 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-600">
                    <channel.icon size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[0.65rem] uppercase tracking-[0.14em] text-neutral-400">{channel.label}</span>
                    <span className="block truncate text-sm font-medium text-neutral-900">{channel.value}</span>
                  </span>
                  <FaArrowUpRightFromSquare size={11} className="shrink-0 text-neutral-300 transition-colors group-hover:text-neutral-600" />
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4 px-5 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-900/[0.04] text-neutral-700">
                <FaLocationDot size={16} />
              </span>
              <span>
                <span className="block font-mono text-[0.65rem] uppercase tracking-[0.14em] text-neutral-400">Location</span>
                <span className="block text-sm font-medium text-neutral-900">{PROFILE.location}</span>
              </span>
            </li>
          </ul>

          <div className="mt-6 rounded-2xl border border-neutral-900/[0.08] bg-white p-5">
            <p className="text-sm font-semibold text-neutral-950">Need my CV?</p>
            <p className="mt-1 text-sm leading-6 text-neutral-600">Download the PDF or open the print-friendly version.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CvDownloadButton variant="compact" label="Download PDF" source="contact" />
              <a href="/cv" className="btn btn-secondary px-4 py-2.5">
                View printable CV
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-neutral-900/[0.08] bg-white p-6 sm:p-8" aria-label="Contact form">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-neutral-800">Name</label>
              <input type="text" autoComplete="name" className={inputClass} {...field('name')} />
              {errors.name && <p id="contact-name-error" className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-neutral-800">Email</label>
              <input type="email" autoComplete="email" className={inputClass} {...field('email')} />
              {errors.email && <p id="contact-email-error" className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
            </div>
          </div>
          <div className="mt-5">
            <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-neutral-800">
              Subject <span className="font-normal text-neutral-400">(optional)</span>
            </label>
            <input type="text" placeholder="e.g. Developer role, school system, Excel training" className={inputClass} {...field('subject')} />
          </div>
          <div className="mt-5">
            <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-neutral-800">Message</label>
            <textarea rows={6} className={`${inputClass} resize-y`} {...field('message')} />
            {errors.message && <p id="contact-message-error" className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="btn btn-primary px-6 py-3 disabled:cursor-not-allowed disabled:opacity-70">
              {isSubmitting ? (
                <>
                  <span aria-hidden className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" /> Sending…
                </>
              ) : (
                <>
                  Send message <FaArrowRight size={11} className="btn-arrow btn-arrow-right" />
                </>
              )}
            </button>
            {sent && <p role="status" className="text-sm text-emerald-700">Thank you — your message has been received.</p>}
          </div>
        </form>
      </div>
    </Section>
  )
}
