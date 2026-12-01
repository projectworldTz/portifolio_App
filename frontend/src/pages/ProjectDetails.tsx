import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaArrowUpRightFromSquare, FaCheck, FaGithub } from 'react-icons/fa6'
import Seo from '@/components/common/Seo'
import Container from '@/components/common/Container'
import ContactButton from '@/components/common/ContactButton'
import DemoCredentials from '@/components/projects/DemoCredentials'
import Skeleton from '@/components/ui/Skeleton'
import NotFound from '@/pages/NotFound'
import { useFetch } from '@/hooks/useFetch'
import { getProjectBySlug } from '@/services/projects'
import { trackEvent } from '@/services/analytics'
import { PROJECT_PROBLEMS } from '@/content/profile'
import { renderInline, stripInline } from '@/utils/richText'

function getYoutubeEmbedUrl(url: string): string | null {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=|youtube\.com\/embed\/)([\w-]+)/)
  return match ? `https://www.youtube.com/embed/${match[1]}` : null
}

const linkButton =
  'inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-900/10 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:border-neutral-900/25'

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>()
  const { data: project, isLoading, error } = useFetch(() => getProjectBySlug(slug!), [slug])

  if (isLoading) {
    return (
      <Container className="py-16">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="mt-4 h-6 w-1/2" />
        <Skeleton className="mt-10 aspect-video w-full" />
      </Container>
    )
  }

  if (error || !project) {
    return <NotFound />
  }

  const embedUrl = project.demo_video_url ? getYoutubeEmbedUrl(project.demo_video_url) : null
  const problem = PROJECT_PROBLEMS[project.slug]
  const features = project.features ?? []

  return (
    <>
      <Seo title={project.title} description={stripInline(project.short_description)} image={project.thumbnail} type="article" />

      <article className="pb-24 pt-10 sm:pt-14">
        <Container>
          <Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-950">
            <FaArrowLeft size={11} /> All projects
          </Link>

          <header className="mt-8 max-w-3xl">
            {project.category && <p className="font-mono text-xs uppercase tracking-[0.16em] text-indigo-600">{project.category.name}</p>}
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-[-0.05em] text-neutral-950 sm:text-6xl">{project.title}</h1>
            <p className="mt-5 text-pretty text-lg leading-8 text-neutral-600">{renderInline(project.short_description)}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {project.demo_url && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('demo_click', project.slug)}
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
                >
                  Open live demo <FaArrowUpRightFromSquare size={11} />
                </a>
              )}
              {project.repo_url && (
                <a
                  href={project.repo_url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('github_click', project.slug)}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-900/10 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:border-neutral-900/25"
                >
                  <FaGithub size={14} /> Source code
                </a>
              )}
            </div>
          </header>

          {project.thumbnail && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="surface mt-12 overflow-hidden rounded-2xl p-1.5"
            >
              <img src={project.thumbnail} alt={`${project.title} screenshot`} decoding="async" fetchPriority="high" className="aspect-video w-full rounded-xl bg-neutral-100 object-contain" />
            </motion.div>
          )}

          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_20rem]">
            <div className="min-w-0 space-y-14">
              {problem && (
                <section aria-labelledby="problem-title">
                  <h2 id="problem-title" className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">The problem</h2>
                  <p className="mt-4 text-xl leading-9 tracking-[-0.01em] text-neutral-900">{problem}</p>
                </section>
              )}

              {project.description && (
                <section aria-labelledby="overview-title">
                  <h2 id="overview-title" className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">Overview</h2>
                  <div className="mt-4 whitespace-pre-line text-base leading-8 text-neutral-700">{renderInline(project.description)}</div>
                </section>
              )}

              {features.length > 0 && (
                <section aria-labelledby="features-title">
                  <h2 id="features-title" className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">
                    Main functionality <span className="text-neutral-400">· {features.length}</span>
                  </h2>
                  <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-[0.95rem] leading-6 text-neutral-800">
                        <FaCheck size={11} className="mt-1.5 shrink-0 text-indigo-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {(project.challenges || project.solutions) && (
                <section className="grid gap-6 sm:grid-cols-2">
                  {project.challenges && (
                    <div className="rounded-2xl border border-neutral-900/[0.08] bg-white p-6">
                      <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-amber-700">The challenge</h2>
                      <p className="mt-3 leading-7 text-neutral-700">{project.challenges}</p>
                    </div>
                  )}
                  {project.solutions && (
                    <div className="rounded-2xl border border-neutral-900/[0.08] bg-white p-6">
                      <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-700">The solution</h2>
                      <p className="mt-3 leading-7 text-neutral-700">{project.solutions}</p>
                    </div>
                  )}
                </section>
              )}

              <DemoCredentials email={project.demo_email} password={project.demo_password} demoUrl={project.demo_url} />

              {project.images.length > 0 && (
                <section aria-labelledby="gallery-title">
                  <h2 id="gallery-title" className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">Screenshots</h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {project.images.map((image) => (
                      <img
                        key={image.id}
                        src={image.url}
                        alt={image.alt_text ?? `${project.title} screenshot`}
                        loading="lazy"
                        decoding="async"
                        className="aspect-video w-full rounded-xl border border-neutral-900/[0.08] bg-white object-contain"
                      />
                    ))}
                  </div>
                </section>
              )}

              {embedUrl && (
                <section aria-labelledby="video-title">
                  <h2 id="video-title" className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">Demo video</h2>
                  <div className="mt-5 aspect-video w-full overflow-hidden rounded-xl">
                    <iframe src={embedUrl} title={`${project.title} demo video`} allowFullScreen loading="lazy" className="h-full w-full" />
                  </div>
                </section>
              )}
            </div>

            <aside className="h-fit rounded-2xl border border-neutral-900/[0.08] bg-white p-6 lg:sticky lg:top-28">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">Project info</h2>
              <dl className="mt-4 space-y-4 text-sm">
                {project.category && (
                  <div>
                    <dt className="text-neutral-500">Category</dt>
                    <dd className="mt-0.5 font-medium text-neutral-900">{project.category.name}</dd>
                  </div>
                )}
                {project.technologies?.length > 0 && (
                  <div>
                    <dt className="text-neutral-500">Technologies</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span key={tech.id} className="rounded-md bg-neutral-900/[0.04] px-2 py-1 text-xs font-medium text-neutral-700">
                          {tech.name}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
                {project.is_purchasable && (
                  <div>
                    <dt className="text-neutral-500">Pricing</dt>
                    <dd className="mt-0.5 text-xl font-semibold text-neutral-950">{project.price ? `$${project.price}` : 'Contact for pricing'}</dd>
                  </div>
                )}
              </dl>
              <div className="mt-6 flex flex-col gap-2.5">
                {project.is_purchasable && <ContactButton className="w-full">Buy now</ContactButton>}
                {project.demo_url && (
                  <a href={project.demo_url} target="_blank" rel="noreferrer" onClick={() => trackEvent('demo_click', project.slug)} className={linkButton}>
                    Live demo <FaArrowUpRightFromSquare size={11} />
                  </a>
                )}
                {project.repo_url && (
                  <a href={project.repo_url} target="_blank" rel="noreferrer" onClick={() => trackEvent('github_click', project.slug)} className={linkButton}>
                    <FaGithub size={14} /> Source code
                  </a>
                )}
                <ContactButton variant="ghost" className="w-full">Ask about this system</ContactButton>
              </div>
            </aside>
          </div>
        </Container>
      </article>
    </>
  )
}
