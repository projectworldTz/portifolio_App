import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { FaArrowDown } from 'react-icons/fa6'
import Section from '@/components/cv/Section'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { EXPERIENCE, PROFILE } from '@/content/profile'
import { DURATION, EASE_OUT, VIEWPORT } from '@/design/motion'
import { trackEvent } from '@/services/analytics'

/**
 * Chapter 5: professional experience — presented as a deep-navy "CV document"
 * band with a timeline whose rail fills while you read.
 */
export default function ExperienceSection() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Professional experience · CV"
      title="Experience across development, consulting and training."
      intro="Hands-on delivery of business software, alongside teaching the same skills to others."
      tone="dark"
      aside={
        <a
          href={PROFILE.cvPdfUrl}
          download={PROFILE.cvPdfFileName}
          onClick={() => trackEvent('cv_download', 'experience')}
          className="btn shrink-0 bg-white px-6 py-3 text-slate-900 shadow-[0_10px_30px_-12px_rgba(0,0,0,.6)] hover:bg-indigo-50"
        >
          Download full CV <FaArrowDown size={11} className="btn-arrow btn-arrow-down" />
        </a>
      }
    >
      <ol ref={listRef} className="relative space-y-5 pl-8 sm:pl-12">
        {/* Timeline rail: faint track + indigo progress that follows scrolling */}
        <span aria-hidden className="absolute bottom-3 left-[7px] top-3 w-px bg-white/10 sm:left-[11px]" />
        <motion.span aria-hidden style={{ scaleY: progress }} className="absolute bottom-3 left-[7px] top-3 w-px origin-top bg-gradient-to-b from-indigo-300 to-sky-300 sm:left-[11px]" />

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
              initial={{ scale: 0.4, backgroundColor: '#0b1324' }}
              whileInView={{ scale: 1, backgroundColor: '#a5b4fc' }}
              viewport={{ once: true, margin: '-35% 0px -45% 0px' }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="absolute -left-8 top-7 h-[15px] w-[15px] rounded-full border-2 border-indigo-300 ring-4 ring-[#0b1324] sm:-left-12 sm:top-8 sm:h-[23px] sm:w-[23px] sm:border-[3px]"
            />
            <article className="group relative grid gap-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-500 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07] hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,.7)] sm:p-8 lg:grid-cols-[.8fr_1.6fr] lg:gap-10">
              {/* Accent bar grows on hover */}
              <span aria-hidden className="absolute inset-y-6 left-0 w-[3px] origin-top scale-y-0 rounded-r-full bg-gradient-to-b from-indigo-300 to-sky-300 transition-transform duration-500 group-hover:scale-y-100" />
              <header className="lg:border-r lg:border-white/10 lg:pr-8">
                {/* Animated date indicator */}
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: DURATION.base, delay: 0.15, ease: EASE_OUT }}
                  className="inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-300/10 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-sky-200"
                >
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                  {job.period}
                </motion.p>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-white">{job.role}</h3>
                <p className="mt-1 font-medium text-indigo-200">{job.organization}</p>
                <p className="mt-1 text-sm text-slate-400">
                  {job.type}
                  {job.location && <> · {job.location}</>}
                </p>
                <ul aria-label="Focus areas" className="mt-5 flex flex-wrap gap-1.5">
                  {job.focus.map((item) => (
                    <li key={item} className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 text-xs font-medium text-slate-300">
                      {item}
                    </li>
                  ))}
                </ul>
              </header>
              <div>
                <p className="text-pretty leading-7 text-slate-200">{job.summary}</p>
                <Stagger as="ul" className="mt-5 space-y-3">
                  {job.responsibilities.map((item) => (
                    <StaggerItem as="li" key={item} className="flex gap-3 text-sm leading-6 text-slate-300 sm:text-[0.95rem]">
                      <span aria-hidden className="mt-[0.6rem] h-1 w-3 shrink-0 rounded-full bg-indigo-300/80 transition-all duration-300 group-hover:w-4 group-hover:bg-sky-300" />
                      {item}
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </article>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
