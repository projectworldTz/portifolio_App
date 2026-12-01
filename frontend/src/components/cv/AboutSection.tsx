import { motion } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa6'
import Section from '@/components/cv/Section'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { PROFESSIONAL_PROFILE, JOURNEY, PROFILE, EDUCATION } from '@/content/profile'
import { EASE_OUT, VIEWPORT } from '@/design/motion'

const FACTS = [
  { label: 'Based in', value: PROFILE.location },
  { label: 'Education', value: `BSc Business IT, ${EDUCATION.institution} (${EDUCATION.year})` },
  { label: 'Practice', value: 'ProjectWorldTZ — business software solutions' },
  { label: 'Teaching', value: 'PHP, Laravel, MySQL, SAD, Excel & Power BI' },
]

/** Chapter 3: professional background — profile, education and the journey so far. */
export default function AboutSection() {
  return (
    <Section id="about" index="01" eyebrow="Professional background" title="Business understanding, translated into working software.">
      <div className="grid gap-10 lg:grid-cols-[1.35fr_.65fr] lg:gap-16">
        {/* Paragraphs reveal one after another as the reader arrives */}
        <Stagger className="space-y-5 text-pretty text-base leading-8 text-neutral-700 sm:text-[1.05rem]">
          {PROFESSIONAL_PROFILE.map((paragraph, i) => (
            <StaggerItem as="p" key={i} className={i === 0 ? 'text-lg leading-8 text-neutral-900 sm:text-xl sm:leading-9' : ''}>
              {paragraph}
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1} from="right" className="h-fit">
          <dl className="divide-y divide-neutral-900/[0.07] rounded-2xl border border-neutral-900/[0.08] bg-white">
            {FACTS.map((fact) => (
              <div key={fact.label} className="px-5 py-4">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-neutral-400">{fact.label}</dt>
                <dd className="mt-1 text-sm font-medium leading-6 text-neutral-900">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Education */}
      <Reveal id="education" className="mt-16 scroll-mt-24">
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
      </Reveal>

      {/* Journey — the line draws itself as the section comes into view */}
      <div className="mt-16">
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">Professional journey</h3>
        </Reveal>
        <div className="relative mt-8">
          <motion.span
            aria-hidden
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-indigo-200 md:left-0 md:top-[7px] md:h-px md:w-full md:origin-left"
            initial={{ scaleX: 0, scaleY: 0 }}
            whileInView={{ scaleX: 1, scaleY: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.2, ease: EASE_OUT }}
          />
          <Stagger as="ol" className="relative grid gap-8 md:grid-cols-5 md:gap-4">
            {JOURNEY.map((step, index) => {
              const current = index === JOURNEY.length - 1
              return (
                <StaggerItem as="li" key={step.id} className="relative pl-8 md:pl-0 md:pt-8">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-1 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 bg-[#f7f7f5] md:top-0 ${current ? 'border-indigo-600' : 'border-indigo-300'}`}
                  >
                    {current && <span className="live-dot h-1.5 w-1.5 rounded-full bg-indigo-600" />}
                  </span>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-indigo-600">{step.period}</p>
                  <p className="mt-2 text-sm font-semibold leading-snug text-neutral-950">{step.title}</p>
                  <p className="mt-1 text-sm leading-6 text-neutral-500">{step.subtitle}</p>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </div>
    </Section>
  )
}
