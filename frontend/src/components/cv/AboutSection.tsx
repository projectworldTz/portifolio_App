import { motion } from 'framer-motion'
import Section from '@/components/cv/Section'
import { PROFESSIONAL_PROFILE, JOURNEY, PROFILE, EDUCATION } from '@/content/profile'

const FACTS = [
  { label: 'Based in', value: PROFILE.location },
  { label: 'Education', value: `BSc Business IT, ${EDUCATION.institution} (${EDUCATION.year})` },
  { label: 'Practice', value: 'ProjectWorldTZ — business software solutions' },
  { label: 'Teaching', value: 'PHP, Laravel, MySQL, SAD, Excel & Power BI' },
]

export default function AboutSection() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="Professional profile"
      title="Business understanding, translated into working software."
    >
      <div className="grid gap-12 lg:grid-cols-[1.35fr_.65fr] lg:gap-16">
        <div className="space-y-5 text-pretty text-base leading-8 text-neutral-700 sm:text-[1.05rem]">
          {PROFESSIONAL_PROFILE.map((paragraph, i) => (
            <p key={i} className={i === 0 ? 'text-lg leading-8 text-neutral-900 sm:text-xl sm:leading-9' : ''}>
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="h-fit divide-y divide-neutral-900/[0.07] rounded-2xl border border-neutral-900/[0.08] bg-white">
          {FACTS.map((fact) => (
            <div key={fact.label} className="px-5 py-4">
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-neutral-400">{fact.label}</dt>
              <dd className="mt-1 text-sm font-medium leading-6 text-neutral-900">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-20">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">Professional journey</h3>
        <ol className="relative mt-8 grid gap-8 md:grid-cols-5 md:gap-4">
          <span aria-hidden className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-neutral-900/10 md:left-0 md:top-[7px] md:h-px md:w-full" />
          {JOURNEY.map((step, index) => (
            <motion.li
              key={step.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="relative pl-8 md:pl-0 md:pt-8"
            >
              <span
                aria-hidden
                className={`absolute left-0 top-1 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 bg-[#f7f7f5] md:top-0 ${
                  index === JOURNEY.length - 1 ? 'border-indigo-600' : 'border-neutral-300'
                }`}
              >
                {index === JOURNEY.length - 1 && <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />}
              </span>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-indigo-600">{step.period}</p>
              <p className="mt-2 text-sm font-semibold leading-snug text-neutral-950">{step.title}</p>
              <p className="mt-1 text-sm leading-6 text-neutral-500">{step.subtitle}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
