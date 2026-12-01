import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaArrowUpRightFromSquare, FaCheck, FaGithub, FaKey } from 'react-icons/fa6'
import type { Project } from '@/types'
import { PROJECT_CASES } from '@/content/profile'
import { ClipReveal, staggerItem } from '@/components/motion/Reveal'
import { Tilt } from '@/components/motion/Interactive'
import FadeImage from '@/components/ui/FadeImage'
import { EASE_OUT } from '@/design/motion'
import { trackEvent } from '@/services/analytics'
import { renderInline } from '@/utils/richText'

interface ProjectCardProps {
  project: Project
  /** Show the problem statement and feature list (homepage showcase). */
  detailed?: boolean
  /** Kept for backwards compatibility with existing call sites. */
  featured?: boolean
}

/** Display name: the case-study name when available, otherwise the record title. */
export function projectName(project: Project): string {
  return PROJECT_CASES[project.slug]?.name ?? project.title
}

const badgeList = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
}
const badge = {
  hidden: { opacity: 0, scale: 0.9, y: 4 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } },
}

/**
 * Project card. Animates as part of a parent <Stagger>. On desktop it tilts
 * subtly toward the pointer, the border lights up, the screenshot pans and a
 * feature overlay slides in. Touch devices keep all key content visible.
 */
export default function ProjectCard({ project, detailed = false }: ProjectCardProps) {
  const caseStudy = PROJECT_CASES[project.slug]
  const name = projectName(project)
  const features = project.features ?? []
  const visibleFeatures = features.slice(0, 6)
  const remaining = features.length - visibleFeatures.length

  return (
    <motion.div variants={staggerItem} className="h-full">
      <Tilt max={3} className="h-full rounded-2xl">
        <article className="surface surface-hover border-anim group relative flex h-full flex-col overflow-hidden rounded-2xl">
          <Link
            to={`/projects/${project.slug}`}
            className="relative block overflow-hidden border-b border-neutral-900/[0.06] bg-neutral-100"
            aria-label={`Open the ${name} case study`}
            tabIndex={-1}
          >
            <ClipReveal>
              {project.thumbnail ? (
                <FadeImage src={project.thumbnail} alt={`${name} screenshot`} loading="lazy" decoding="async" className="preview-pan aspect-[16/10] w-full object-cover" />
              ) : (
                <div className="dot-grid flex aspect-[16/10] items-end p-6">
                  <span className="text-2xl font-semibold tracking-[-0.03em] text-neutral-400">{name}</span>
                </div>
              )}
            </ClipReveal>

            {/* Desktop hover overlay: key features at a glance (touch devices see them in the card body) */}
            {features.length > 0 && (
              <div className="pointer-events-none absolute inset-0 hidden flex-col justify-end bg-gradient-to-t from-neutral-950/85 via-neutral-950/40 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:hover)]:flex">
                <p className="translate-y-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-indigo-200 transition-transform duration-500 group-hover:translate-y-0">Key features</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {features.slice(0, 4).map((feature, i) => (
                    <li
                      key={feature}
                      style={{ transitionDelay: `${80 + i * 50}ms` }}
                      className="translate-y-3 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-white opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <span className="pointer-events-none absolute right-3 top-3 inline-flex -translate-y-2 items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-neutral-900 opacity-0 shadow-lg backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              Case study <FaArrowRight size={9} />
            </span>
          </Link>

          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              {project.category && <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-indigo-600">{project.category.name}</span>}
              {project.has_demo_credentials && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.68rem] font-semibold text-emerald-700">
                  <FaKey size={8} /> Demo login
                </span>
              )}
            </div>

            <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-neutral-950 transition-colors group-hover:text-indigo-700">
              <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-10">
                {name}
              </Link>
            </h3>
            <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-[0.95rem] sm:leading-7">{renderInline(project.short_description)}</p>

            {detailed && caseStudy && (
              <div className="mt-5 rounded-xl border border-neutral-900/[0.05] bg-neutral-900/[0.025] p-4">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-neutral-500">Problem it solves</p>
                <p className="mt-1.5 text-sm leading-6 text-neutral-700">{caseStudy.problem}</p>
              </div>
            )}

            {detailed && visibleFeatures.length > 0 && (
              <div className="mt-5">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-neutral-500">Main functionality</p>
                <ul className="mt-2.5 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
                  {visibleFeatures.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm leading-6 text-neutral-700">
                      <FaCheck aria-hidden size={10} className="mt-[0.45rem] shrink-0 text-indigo-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {remaining > 0 && <p className="mt-2 text-xs text-neutral-500">+ {remaining} more in the case study</p>}
              </div>
            )}

            {project.technologies?.length > 0 && (
              <motion.ul variants={badgeList} initial="hidden" whileInView="visible" viewport={{ once: true }} aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 5).map((tech) => (
                  <motion.li
                    key={tech.id}
                    variants={badge}
                    className="rounded-md border border-neutral-900/[0.06] bg-neutral-900/[0.03] px-2 py-1 text-xs font-medium text-neutral-600 transition-colors duration-300 group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-700"
                  >
                    {tech.name}
                  </motion.li>
                ))}
              </motion.ul>
            )}

            <div aria-hidden className="flex-1" />
            <div className="relative z-20 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-900/[0.06] pt-5">
              <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-950">
                Case study <FaArrowRight size={11} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              {project.demo_url && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('demo_click', project.slug)}
                  className="group/demo inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-indigo-600"
                >
                  Live demo <FaArrowUpRightFromSquare size={10} className="transition-transform duration-300 group-hover/demo:-translate-y-0.5 group-hover/demo:translate-x-0.5" />
                </a>
              )}
              {project.repo_url && (
                <a
                  href={project.repo_url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('github_click', project.slug)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-950"
                >
                  <FaGithub size={13} /> Source
                </a>
              )}
            </div>
          </div>
        </article>
      </Tilt>
    </motion.div>
  )
}
