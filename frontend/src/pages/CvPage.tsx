import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowDown, FaArrowLeft, FaPrint } from 'react-icons/fa6'
import Seo from '@/components/common/Seo'
import {
  PROFILE,
  PROFESSIONAL_PROFILE,
  EXPERIENCE,
  EDUCATION,
  SKILL_GROUPS,
  COMPETENCIES,
  CV_PROJECTS,
} from '@/content/profile'
import { trackEvent, trackPageView } from '@/services/analytics'

function CvHeading({ children }: { children: string }) {
  return (
    <h2 className="cv-heading mb-3 flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-indigo-700">
      {children}
      <span aria-hidden className="h-px flex-1 bg-neutral-200" />
    </h2>
  )
}

/**
 * Print-optimised CV document (A4). Also used to generate the downloadable PDF:
 * `npm run cv:pdf` prints this page with a headless browser.
 */
export default function CvPage() {
  useEffect(() => {
    trackPageView('/cv')
  }, [])

  return (
    <div className="cv-root min-h-svh bg-neutral-200/70 font-display text-neutral-900 print:bg-white">
      <Seo title="Curriculum Vitae" type="profile" description={`Curriculum vitae of ${PROFILE.name} — ${PROFILE.title}.`} />

      <div className="cv-toolbar sticky top-0 z-10 border-b border-neutral-300/60 bg-white/85 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-950">
            <FaArrowLeft size={11} /> Back to website
          </Link>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-900/10 bg-white px-4 py-2 text-sm font-semibold text-neutral-800 hover:border-neutral-900/25"
            >
              <FaPrint size={12} /> Print
            </button>
            <a
              href={PROFILE.cvPdfUrl}
              download={PROFILE.cvPdfFileName}
              onClick={() => trackEvent('cv_download', 'cv-page')}
              className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-600"
            >
              Download PDF <FaArrowDown size={11} />
            </a>
          </div>
        </div>
      </div>

      <main className="cv-sheet mx-auto my-8 max-w-[210mm] bg-white px-[14mm] py-[13mm] text-[9.5pt] leading-[1.45] shadow-xl print:m-0 print:max-w-none print:p-0 print:shadow-none">
        <header className="border-b-2 border-neutral-900 pb-4">
          <h1 className="text-[24pt] font-bold leading-tight tracking-[-0.03em] text-neutral-950">{PROFILE.name}</h1>
          <p className="mt-1 text-[11pt] font-medium text-indigo-700">{PROFILE.title}</p>
          <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[8.5pt] text-neutral-700">
            <li>{PROFILE.location}</li>
            <li><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
            <li><a href={PROFILE.whatsappUrl}>{PROFILE.phoneDisplay}</a></li>
            <li><a href={PROFILE.githubUrl}>github.com/{PROFILE.githubHandle}</a></li>
            <li><a href={PROFILE.portfolioUrl}>{PROFILE.portfolioDisplay}</a></li>
          </ul>
        </header>

        <section className="cv-block mt-4">
          <CvHeading>Professional Profile</CvHeading>
          <div className="space-y-2 text-neutral-800">
            {PROFESSIONAL_PROFILE.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <CvHeading>Work Experience</CvHeading>
          <div className="space-y-3">
            {EXPERIENCE.map((job) => (
              <article key={job.id} className="cv-block">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-[10.5pt] font-semibold text-neutral-950">{job.role}</h3>
                  <p className="text-[9pt] font-medium text-neutral-600">{job.period}</p>
                </div>
                <p className="text-[9.5pt] font-medium text-neutral-700">
                  {job.organization}
                  {job.location && <span className="font-normal text-neutral-500"> · {job.location}</span>}
                </p>
                <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-neutral-800 marker:text-neutral-400">
                  {job.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="cv-block mt-4">
          <CvHeading>Education</CvHeading>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="text-[10.5pt] font-semibold text-neutral-950">{EDUCATION.degree}</h3>
            <p className="text-[9pt] font-medium text-neutral-600">{EDUCATION.year}</p>
          </div>
          <p className="text-[9.5pt] font-medium text-neutral-700">{EDUCATION.institution}</p>
          <p className="mt-1 text-neutral-800">
            Relevant areas: {EDUCATION.relevance.map((item) => item.area).join(', ')}.
          </p>
        </section>

        <section className="cv-block mt-4">
          <CvHeading>Technical Skills</CvHeading>
          <dl className="grid gap-1.5">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="grid grid-cols-[42mm_1fr] gap-3">
                <dt className="font-semibold text-neutral-950">{group.title}</dt>
                <dd className="text-neutral-800">{group.skills.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-4">
          <CvHeading>Selected Software Projects — ProjectWorldTZ</CvHeading>
          <div className="space-y-2.5">
            {CV_PROJECTS.map((project) => (
              <article key={project.name} className="cv-block">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold text-neutral-950">{project.name}</h3>
                  <p className="text-[8.5pt] text-neutral-500">{project.url}</p>
                </div>
                <p className="text-neutral-800">{project.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cv-block mt-4">
          <CvHeading>Professional Competencies</CvHeading>
          <p className="text-neutral-800">{COMPETENCIES.map((item) => item.title).join(' · ')}</p>
        </section>

        <footer className="mt-6 border-t border-neutral-200 pt-2 text-[8pt] text-neutral-500">
          References available on request · {PROFILE.portfolioDisplay}
        </footer>
      </main>
    </div>
  )
}
