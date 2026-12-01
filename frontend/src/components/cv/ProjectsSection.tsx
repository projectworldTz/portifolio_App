import { Link } from 'react-router-dom'
import { FaArrowRight, FaGithub } from 'react-icons/fa6'
import Section from '@/components/cv/Section'
import Skeleton from '@/components/ui/Skeleton'
import ProjectCard from '@/components/projects/ProjectCard'
import { useFetch } from '@/hooks/useFetch'
import { listProjects } from '@/services/projects'
import { PROFILE } from '@/content/profile'
import { trackEvent } from '@/services/analytics'

export default function ProjectsSection() {
  const { data: projects, isLoading, error } = useFetch(() => listProjects({ sort: 'featured' }), [])
  const showcase = (projects ?? []).filter((project) => project.is_featured)
  const list = showcase.length > 0 ? showcase : projects ?? []

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Software portfolio"
      title="Products built under ProjectWorldTZ."
      intro="Business systems designed and developed for real operational needs — schools, retail, hospitality, photography and logistics."
      tone="muted"
      aside={
        <div className="flex shrink-0 flex-wrap gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent('github_click', 'projects-section')}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-900/10 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:border-neutral-900/25"
          >
            <FaGithub size={14} /> GitHub
          </a>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
          >
            All projects <FaArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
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
        <div className="grid gap-6 md:grid-cols-2">
          {list.map((project) => (
            <ProjectCard key={project.id} project={project} detailed />
          ))}
        </div>
      )}
    </Section>
  )
}
