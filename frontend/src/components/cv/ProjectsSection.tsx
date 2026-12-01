import { Link } from 'react-router-dom'
import { FaArrowRight, FaGithub } from 'react-icons/fa6'
import Section from '@/components/cv/Section'
import Skeleton from '@/components/ui/Skeleton'
import ProjectCard from '@/components/projects/ProjectCard'
import { Stagger } from '@/components/motion/Reveal'
import { showcaseProjects, useProjects } from '@/hooks/useProjects'
import { PROFILE } from '@/content/profile'
import { trackEvent } from '@/services/analytics'

/** Chapter 6: software solutions built under ProjectWorldTZ. */
export default function ProjectsSection() {
  const { projects, isLoading, error } = useProjects()
  const list = showcaseProjects(projects)

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Software solutions"
      title="Products built under ProjectWorldTZ."
      tone="muted"
      intro="Business systems designed and developed for real operational needs. Open any project for the full case study."
      aside={
        <div className="flex shrink-0 flex-wrap gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent('github_click', 'projects-section')}
            className="btn btn-secondary px-4 py-2.5"
          >
            <FaGithub size={14} /> GitHub
          </a>
          <Link
            to="/projects"
            className="btn btn-primary px-4 py-2.5"
          >
            All projects <FaArrowRight size={11} className="btn-arrow btn-arrow-right" />
          </Link>
        </div>
      }
    >
      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-[34rem]" />
          ))}
        </div>
      ) : error || list.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 p-10 text-center">
          <p className="text-neutral-600">Projects could not be loaded right now.</p>
          <Link to="/projects" className="mt-3 inline-flex text-sm font-semibold text-indigo-600">
            Try the projects page →
          </Link>
        </div>
      ) : (
        <Stagger className="grid gap-6 md:grid-cols-2">
          {list.map((project) => (
            <ProjectCard key={project.id} project={project} detailed />
          ))}
        </Stagger>
      )}
    </Section>
  )
}
