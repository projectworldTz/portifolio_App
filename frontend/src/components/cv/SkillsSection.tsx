import { motion } from 'framer-motion'
import { FaCode, FaDatabase, FaChartColumn, FaDiagramProject, FaUserGroup } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import Section from '@/components/cv/Section'
import { SKILL_GROUPS, COMPETENCIES } from '@/content/profile'

const GROUP_ICONS: IconType[] = [FaCode, FaDatabase, FaChartColumn, FaDiagramProject, FaUserGroup]

export default function SkillsSection() {
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Technical skills"
      title="Tools and methods I use in real projects."
      intro="Grouped by how they are applied — from building applications to analysing processes and reporting on data."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, index) => {
          const Icon = GROUP_ICONS[index] ?? FaCode
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className={`rounded-2xl border border-neutral-900/[0.08] bg-white p-6 ${index === 3 ? 'lg:col-span-2' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900/[0.04] text-neutral-700">
                  <Icon size={15} />
                </span>
                <h3 className="font-semibold tracking-[-0.01em] text-neutral-950">{group.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-neutral-500">{group.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-full border border-neutral-900/[0.09] px-3 py-1.5 text-sm text-neutral-700">
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </div>

      <div id="competencies" className="mt-20 scroll-mt-24">
        <div className="max-w-2xl">
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">Professional competencies</h3>
          <p className="mt-4 text-2xl font-semibold leading-snug tracking-[-0.03em] text-neutral-950 sm:text-3xl">How I approach the work.</p>
        </div>
        <dl className="mt-10 grid gap-x-10 gap-y-8 border-t border-neutral-900/[0.08] pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {COMPETENCIES.map((item, index) => (
            <div key={item.title}>
              <dt className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-indigo-600">{String(index + 1).padStart(2, '0')}</span>
                <span className="font-semibold text-neutral-950">{item.title}</span>
              </dt>
              <dd className="mt-2 pl-8 text-sm leading-6 text-neutral-600">{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
