import { motion } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa6'
import Section from '@/components/cv/Section'
import CvDownloadButton from '@/components/cv/CvDownloadButton'
import { EXPERIENCE, EDUCATION } from '@/content/profile'

export default function ExperienceSection() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Work experience"
      title="Experience across development, consulting and training."
      intro="Hands-on delivery of business software, alongside teaching the same skills to others."
      tone="muted"
      aside={<CvDownloadButton variant="secondary" label="Download full CV" source="experience" className="shrink-0" />}
    >
      <ol className="relative space-y-6">
        {EXPERIENCE.map((job, index) => (
          <motion.li
            key={job.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.04 }}
          >
            <article className="grid gap-6 rounded-2xl border border-neutral-900/[0.08] bg-white p-6 sm:p-8 lg:grid-cols-[.8fr_1.6fr] lg:gap-10">
              <header>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-indigo-600">{job.period}</p>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-neutral-950">{job.role}</h3>
                <p className="mt-1 font-medium text-neutral-700">{job.organization}</p>
                <p className="mt-1 text-sm text-neutral-500">
                  {job.type}
                  {job.location && <> · {job.location}</>}
                </p>
                <ul aria-label="Focus areas" className="mt-5 flex flex-wrap gap-1.5">
                  {job.focus.map((item) => (
                    <li key={item} className="rounded-md bg-neutral-900/[0.04] px-2 py-1 text-xs font-medium text-neutral-600">
                      {item}
                    </li>
                  ))}
                </ul>
              </header>
              <div>
                <p className="text-pretty leading-7 text-neutral-700">{job.summary}</p>
                <ul className="mt-5 space-y-3">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-neutral-600 sm:text-[0.95rem]">
                      <span aria-hidden className="mt-[0.6rem] h-1 w-3 shrink-0 rounded-full bg-indigo-500/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </motion.li>
        ))}
      </ol>

      <div id="education" className="mt-16 scroll-mt-24">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">Education</h3>
        <article className="mt-6 grid gap-8 rounded-2xl border border-neutral-900/[0.08] bg-white p-6 sm:p-8 lg:grid-cols-[.8fr_1.6fr] lg:gap-10">
          <header>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FaGraduationCap size={18} />
            </span>
            <p className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-indigo-600">Graduated {EDUCATION.year}</p>
            <h4 className="mt-2 text-xl font-semibold leading-snug tracking-[-0.02em] text-neutral-950">{EDUCATION.degree}</h4>
            <p className="mt-1 font-medium text-neutral-700">{EDUCATION.institution}</p>
          </header>
          <div>
            <p className="leading-7 text-neutral-700">{EDUCATION.description}</p>
            <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {EDUCATION.relevance.map((item) => (
                <div key={item.area}>
                  <dt className="text-sm font-semibold text-neutral-950">{item.area}</dt>
                  <dd className="mt-1 text-sm leading-6 text-neutral-600">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </div>
    </Section>
  )
}
