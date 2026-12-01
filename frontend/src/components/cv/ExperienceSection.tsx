import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Section from '@/components/cv/Section'
import CvDownloadButton from '@/components/cv/CvDownloadButton'
import { EXPERIENCE } from '@/content/profile'
import { DURATION, EASE_OUT, VIEWPORT } from '@/design/motion'

/** Chapter 5: professional experience as a timeline whose rail fills while you read. */
export default function ExperienceSection() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Professional experience"
      title="Experience across development, consulting and training."
      intro="Hands-on delivery of business software, alongside teaching the same skills to others."
      aside={<CvDownloadButton variant="secondary" label="Download full CV" source="experience" className="shrink-0" />}
    >
      <ol ref={listRef} className="relative space-y-6 pl-8 sm:pl-12">
        {/* Timeline rail: grey track + indigo progress that follows scrolling */}
        <span aria-hidden className="absolute bottom-3 left-[7px] top-3 w-px bg-neutral-900/10 sm:left-[11px]" />
        <motion.span
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute bottom-3 left-[7px] top-3 w-px origin-top bg-indigo-500 sm:left-[11px]"
        />

        {EXPERIENCE.map((job) => (
          <motion.li
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            className="relative"
          >
            <motion.span
              aria-hidden
              initial={{ scale: 0.4, backgroundColor: '#ffffff' }}
              whileInView={{ scale: 1, backgroundColor: '#4f46e5' }}
              viewport={{ once: true, margin: '-35% 0px -45% 0px' }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="absolute -left-8 top-7 h-[15px] w-[15px] rounded-full border-2 border-indigo-500 ring-4 ring-[#f7f7f5] sm:-left-12 sm:top-8 sm:h-[23px] sm:w-[23px] sm:border-[3px]"
            />
            <article className="surface-hover grid gap-6 rounded-2xl border border-neutral-900/[0.08] bg-white p-6 sm:p-8 lg:grid-cols-[.8fr_1.6fr] lg:gap-10">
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
    </Section>
  )
}
