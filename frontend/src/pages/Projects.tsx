import { useMemo, useState } from 'react'
import Seo from '@/components/common/Seo'
import Container from '@/components/common/Container'
import PageHeader from '@/components/common/PageHeader'
import Skeleton from '@/components/ui/Skeleton'
import ProjectCard from '@/components/projects/ProjectCard'
import { Stagger } from '@/components/motion/Reveal'
import { useFetch } from '@/hooks/useFetch'
import { listProjects } from '@/services/projects'

export default function Projects() {
  const [category, setCategory] = useState('All')
  const { data: projects, isLoading } = useFetch(() => listProjects({ sort: 'featured' }), [])
  const categories = useMemo(
    () => ['All', ...new Set(projects?.map((project) => project.category?.name).filter((name): name is string => Boolean(name)) ?? [])],
    [projects],
  )
  const visibleProjects = category === 'All' ? projects : projects?.filter((project) => project.category?.name === category)

  return (
    <>
      <Seo title="Business Software Projects in Tanzania" description="Business software built by ProjectWorldTZ in Tanzania: school management, retail POS, photography business management, hotel and logistics systems." />
      <PageHeader
        eyebrow="Software portfolio"
        title="Projects and software products."
        description="Business management systems and web applications developed under ProjectWorldTZ. Open any project for its full feature list, links and demo access."
      />
      <section className="pb-24">
        <Container>
          {categories.length > 2 && (
            <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {categories.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setCategory(name)}
                  aria-pressed={category === name}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    category === name ? 'bg-neutral-950 text-white' : 'border border-neutral-900/10 bg-white text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
          <Stagger key={category} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-[28rem]" />)
            ) : visibleProjects?.length ? (
              visibleProjects.map((project) => <ProjectCard key={project.id} project={project} />)
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-neutral-300 py-16 text-center">
                <p className="text-neutral-500">No published work in this category yet.</p>
              </div>
            )}
          </Stagger>
        </Container>
      </section>
    </>
  )
}
