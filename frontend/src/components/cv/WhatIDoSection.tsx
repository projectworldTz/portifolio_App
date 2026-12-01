import { FaLaptopCode, FaMagnifyingGlassChart, FaChalkboardUser } from 'react-icons/fa6'
import Container from '@/components/common/Container'
import { CountUp, Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { showcaseProjects, useProjects } from '@/hooks/useProjects'
import { INDUSTRIES_SERVED, TEACHING_SINCE, TRAINING_ENGAGEMENTS } from '@/content/profile'

const PILLARS = [
  {
    icon: FaLaptopCode,
    title: 'Build',
    lead: 'Business software',
    text: 'Web-based management systems for schools, retail, hotels, photography studios and logistics companies — designed, developed, deployed and supported.',
  },
  {
    icon: FaMagnifyingGlassChart,
    title: 'Analyse',
    lead: 'Processes & data',
    text: 'Requirements gathering, systems analysis and database design, so the software reflects how the organisation actually works.',
  },
  {
    icon: FaChalkboardUser,
    title: 'Teach',
    lead: 'Technical training',
    text: 'PHP, Laravel, MySQL, Systems Analysis and Design, Advanced Excel and Power BI — taught with a practical, hands-on focus.',
  },
]

function yearsSince(date: Date): number {
  const now = new Date()
  let years = now.getFullYear() - date.getFullYear()
  if (now.getMonth() < date.getMonth()) years -= 1
  return Math.max(years, 0)
}

/** Chapter 2 of the story: what I do, backed by verifiable numbers. */
export default function WhatIDoSection() {
  const { projects } = useProjects()
  const projectCount = showcaseProjects(projects).length
  const teachingYears = yearsSince(TEACHING_SINCE)

  const stats = [
    { value: projectCount, suffix: '', label: 'Business systems in the portfolio', note: 'Live projects under ProjectWorldTZ', ready: projects !== null },
    { value: INDUSTRIES_SERVED.length, suffix: '', label: 'Industries served', note: INDUSTRIES_SERVED.join(' · '), ready: true },
    { value: teachingYears, suffix: '+', label: 'Years of technical training', note: 'Since February 2024 at PCTL', ready: true },
    { value: TRAINING_ENGAGEMENTS.length, suffix: '', label: 'Training engagements', note: TRAINING_ENGAGEMENTS.join(' · '), ready: true },
  ]

  return (
    <section id="what-i-do" aria-labelledby="what-i-do-title" className="scroll-mt-24 pb-20 sm:pb-28">
      <Container>
        <Reveal className="max-w-2xl">
          <h2 id="what-i-do-title" className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">What I do</h2>
          <p className="mt-4 text-balance text-2xl font-semibold leading-snug tracking-[-0.03em] text-neutral-950 sm:text-3xl">
            I build business software, analyse how organisations work, and teach others to do the same.
          </p>
        </Reveal>

        <Stagger className="mt-10 grid gap-4 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <StaggerItem key={pillar.title} className="surface surface-hover rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <pillar.icon size={16} />
                </span>
                <div>
                  <p className="text-lg font-semibold tracking-[-0.02em] text-neutral-950">{pillar.title}</p>
                  <p className="text-xs font-medium text-neutral-500">{pillar.lead}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-neutral-600">{pillar.text}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Stagger as="ul" className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-neutral-900/[0.08] lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem as="li" key={stat.label} className="bg-white p-5 sm:p-6">
              <p className="text-4xl font-semibold tabular-nums tracking-[-0.04em] text-neutral-950 sm:text-5xl">
                {stat.ready ? <CountUp value={stat.value} suffix={stat.suffix} /> : <span className="text-neutral-300">—</span>}
              </p>
              <p className="mt-2 text-sm font-medium text-neutral-900">{stat.label}</p>
              <p className="mt-1 text-xs leading-5 text-neutral-500">{stat.note}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
