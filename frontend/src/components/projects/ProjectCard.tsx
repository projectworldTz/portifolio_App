import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaArrowUpRightFromSquare, FaGithub, FaKey } from 'react-icons/fa6'
import type { Project } from '@/types'
import { PROJECT_PROBLEMS } from '@/content/profile'
import { trackEvent } from '@/services/analytics'
import { renderInline } from '@/utils/richText'

interface ProjectCardProps {
  project: Project
  /** Show the problem statement and feature list (homepage showcase). */
  detailed?: boolean
  /** Kept for backwards compatibility with existing call sites. */
  featured?: boolean
}

export default function ProjectCard({ project, detailed = false }: ProjectCardProps) {
  const problem = PROJECT_PROBLEMS[project.slug]
  const features = project.features ?? []
  const visibleFeatures = features.slice(0, 6)
  const remaining = features.length - visibleFeatures.length

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="surface surface-hover group relative flex flex-col overflow-hidden rounded-2xl"
    >
      <Link
        to={`/projects/${project.slug}`}
        className="relative block overflow-hidden border-b border-neutral-900/[0.06] bg-neutral-100"
        aria-label={`View ${project.title} details`}
        tabIndex={-1}
      >
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="dot-grid flex aspect-[16/10] items-end p-6">
            <span className="text-2xl font-semibold tracking-[-0.03em] text-neutral-400">{project.title}</span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          {project.category && (
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-indigo-600">{project.category.name}</span>
          )}
          {project.has_demo_credentials && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.68rem] font-semibold text-emerald-700">
              <FaKey size={8} /> Demo login
            </span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-neutral-950">
          <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-[0.95rem] sm:leading-7">{renderInline(project.short_description)}</p>

        {detailed && problem && (
          <div className="mt-5 rounded-xl bg-neutral-900/[0.03] p-4">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-neutral-500">Problem it solves</p>
            <p className="mt-1.5 text-sm leading-6 text-neutral-700">{problem}</p>
          </div>
        )}

        {detailed && visibleFeatures.length > 0 && (
          <div className="mt-5">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-neutral-500">Main functionality</p>
            <ul className="mt-2.5 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
              {visibleFeatures.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm leading-6 text-neutral-700">
                  <span aria-hidden className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                  {feature}
                </li>
              ))}
            </ul>
            {remaining > 0 && <p className="mt-2 text-xs text-neutral-500">+ {remaining} more in the full project view</p>}
          </div>
        )}

        {project.technologies?.length > 0 && (
          <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <li key={tech.id} className="rounded-md bg-neutral-900/[0.04] px-2 py-1 text-xs font-medium text-neutral-600">
                {tech.name}
              </li>
            ))}
          </ul>
        )}

        <div aria-hidden className="flex-1" />
        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-neutral-900/[0.06] pt-5">
          <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-950">
            Project details <FaArrowRight size={11} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent('demo_click', project.slug)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-indigo-600"
            >
              Live demo <FaArrowUpRightFromSquare size={10} />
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
    </motion.article>
  )
}
