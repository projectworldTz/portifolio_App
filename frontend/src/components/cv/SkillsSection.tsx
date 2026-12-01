import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaCode, FaDatabase, FaChartColumn, FaDiagramProject, FaUserGroup } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import Section from '@/components/cv/Section'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { SKILL_GROUPS, COMPETENCIES } from '@/content/profile'
import { DURATION, EASE_OUT } from '@/design/motion'

const GROUP_ICONS: Record<string, IconType> = {
  development: FaCode,
  databases: FaDatabase,
  bi: FaChartColumn,
  analysis: FaDiagramProject,
  professional: FaUserGroup,
}

/** Chapter 4: technical capabilities — explorable by category, with real-world application. */
export default function SkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const active = SKILL_GROUPS[activeIndex]
  const ActiveIcon = GROUP_ICONS[active.id] ?? FaCode

  // WAI-ARIA tabs keyboard pattern: arrows move, Home/End jump.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = SKILL_GROUPS.length - 1
    let next = activeIndex
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = activeIndex === last ? 0 : activeIndex + 1
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = activeIndex === 0 ? last : activeIndex - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    else return
    event.preventDefault()
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical capabilities"
      title="Tools and methods — and where I actually use them."
      tone="muted"
      intro="Choose a category to see the skills and how each one is applied in real projects, teaching and client work."
    >
      <Reveal className="grid gap-6 lg:grid-cols-[17rem_1fr] lg:gap-8">
        <div
          role="tablist"
          aria-label="Skill categories"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] ?? FaCode
            const selected = index === activeIndex
            return (
              <button
                key={group.id}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                id={`${baseId}-tab-${group.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={`relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors lg:w-full ${
                  selected ? 'text-white' : 'border border-neutral-900/[0.08] bg-white text-neutral-600 hover:border-neutral-900/20 hover:text-neutral-950'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="skills-active-tab"
                    transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    className="absolute inset-0 rounded-xl bg-neutral-950"
                  />
                )}
                <Icon size={14} className={`relative shrink-0 ${selected ? 'text-indigo-300' : 'text-neutral-400'}`} />
                <span className="relative whitespace-nowrap">
                  <span className="lg:hidden">{group.shortTitle}</span>
                  <span className="hidden lg:inline">{group.title}</span>
                </span>
                <span className={`relative ml-auto hidden font-mono text-[0.68rem] lg:inline ${selected ? 'text-neutral-400' : 'text-neutral-400'}`}>
                  {group.skills.length}
                </span>
              </button>
            )
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="min-h-[22rem] rounded-2xl border border-neutral-900/[0.08] bg-white p-6 sm:p-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: DURATION.fast + 0.1, ease: EASE_OUT }}
            >
              <div className="flex items-start gap-4">
                <motion.span
                  initial={{ rotate: -20, scale: 0.7, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-sky-50 text-indigo-600 ring-1 ring-indigo-100"
                >
                  <ActiveIcon size={17} />
                </motion.span>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-neutral-950">{active.title}</h3>
                  <p className="mt-1 text-sm text-neutral-500">{active.description}</p>
                </div>
              </div>

              <ul aria-label={`${active.title} skills`} className="mt-6 flex flex-wrap gap-2">
                {active.skills.map((skill, i) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: DURATION.fast, delay: 0.05 + i * 0.03, ease: EASE_OUT }}
                    className="rounded-full border border-neutral-900/[0.1] px-3 py-1.5 text-sm font-medium text-neutral-800"
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>

              <h4 className="mt-8 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-neutral-500">In practice</h4>
              <dl className="mt-4 divide-y divide-neutral-900/[0.06] border-t border-neutral-900/[0.06]">
                {active.applications.map((item, i) => (
                  <motion.div
                    key={item.skill}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.15 + i * 0.07, ease: EASE_OUT }}
                    className="group -mx-3 grid gap-1 rounded-xl px-3 py-4 transition-colors duration-300 hover:bg-indigo-50/60 sm:grid-cols-[13rem_1fr] sm:gap-6"
                  >
                    <dt className="flex items-center gap-2 text-sm font-semibold text-neutral-950">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-indigo-300 transition-all duration-300 group-hover:w-3 group-hover:bg-indigo-500" />
                      {item.skill}
                    </dt>
                    <dd className="text-sm leading-6 text-neutral-600 transition-colors group-hover:text-neutral-800">{item.detail}</dd>
                  </motion.div>
                ))}
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>

      <div id="competencies" className="mt-20 scroll-mt-24">
        <Reveal className="max-w-2xl">
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">Professional competencies</h3>
          <p className="mt-4 text-2xl font-semibold leading-snug tracking-[-0.03em] text-neutral-950 sm:text-3xl">How I approach the work.</p>
        </Reveal>
        <Stagger as="dl" className="mt-10 grid gap-x-10 gap-y-8 border-t border-neutral-900/[0.08] pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {COMPETENCIES.map((item, index) => (
            <StaggerItem key={item.title}>
              <dt className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-indigo-600">{String(index + 1).padStart(2, '0')}</span>
                <span className="font-semibold text-neutral-950">{item.title}</span>
              </dt>
              <dd className="mt-2 pl-8 text-sm leading-6 text-neutral-600">{item.description}</dd>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}
