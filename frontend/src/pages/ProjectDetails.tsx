import { useCallback, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FaArrowLeft, FaArrowUpRightFromSquare, FaCheck, FaGithub } from 'react-icons/fa6'
import Seo from '@/components/common/Seo'
import Container from '@/components/common/Container'
import ContactButton from '@/components/common/ContactButton'
import DemoCredentials from '@/components/projects/DemoCredentials'
import ImageLightbox from '@/components/projects/ImageLightbox'
import { projectName } from '@/components/projects/ProjectCard'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import Skeleton from '@/components/ui/Skeleton'
import NotFound from '@/pages/NotFound'
import { useFetch } from '@/hooks/useFetch'
import { getProjectBySlug } from '@/services/projects'
import { trackEvent } from '@/services/analytics'
import { PROJECT_CASES } from '@/content/profile'
import { EASE_OUT } from '@/design/motion'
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
  const [lightbox, setLightbox] = useState<number | null>(null)
  const onLightboxChange = useCallback((i: number | null) => setLightbox(i), [])
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], [-24, 24])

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
  const caseStudy = PROJECT_CASES[project.slug]
  const name = projectName(project)
  const gallery = [
    ...(project.thumbnail ? [{ url: project.thumbnail, alt: `${name} screenshot` }] : []),
    ...project.images.map((image) => ({ url: image.url, alt: image.alt_text ?? `${name} screenshot` })),
  ]
  const features = project.features ?? []

  return (
    <>
      <Seo title={`${name} — case study`} description={stripInline(project.short_description)} image={project.thumbnail} type="article" />

      <article className="pb-24 pt-10 sm:pt-14">
        <Container>
          <Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-950">
            <FaArrowLeft size={11} /> All projects
          </Link>

          <motion.header initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE_OUT }} className="mt-8 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-indigo-600">
              Case study{project.category && <span className="text-neutral-400"> · {project.category.name}</span>}
            </p>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-[-0.05em] text-neutral-950 sm:text-6xl">{name}</h1>
            {caseStudy && <p className="mt-3 text-sm font-medium text-neutral-500">Built for: {caseStudy.audience}</p>}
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
          </motion.header>

          {project.thumbnail && (
            <motion.div
              ref={heroRef}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
              className="surface mt-12 overflow-hidden rounded-2xl p-1.5"
            >
              <button type="button" onClick={() => setLightbox(0)} className="group relative block w-full overflow-hidden rounded-xl bg-neutral-100" aria-label="Enlarge screenshot">
                <motion.img style={{ y: heroY }} src={project.thumbnail} alt={`${name} screenshot`} decoding="async" fetchPriority="high" className="aspect-video w-full scale-[1.06] object-contain" />
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-neutral-950/80 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">Click to enlarge</span>
              </button>
            </motion.div>
          )}

          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_20rem]">
            <div className="min-w-0 space-y-14">
              {caseStudy && (
                <Reveal as="section" className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-neutral-900/[0.08] bg-white p-6">
                    <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">Business problem</h2>
                    <p className="mt-3 leading-7 text-neutral-800">{caseStudy.problem}</p>
                  </div>
                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">
                    <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-indigo-700">Technical solution</h2>
                    <p className="mt-3 leading-7 text-neutral-800">{caseStudy.solution}</p>
                  </div>
                </Reveal>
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
                  <Stagger as="ul" className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {features.map((feature) => (
                      <StaggerItem as="li" key={feature} className="flex items-start gap-3 text-[0.95rem] leading-6 text-neutral-800">
                        <FaCheck size={11} className="mt-1.5 shrink-0 text-indigo-600" />
                        {feature}
                      </StaggerItem>
                    ))}
                  </Stagger>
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
                    {project.images.map((image, i) => (
                      <button
                        key={image.id}
                        type="button"
                        onClick={() => setLightbox(i + (project.thumbnail ? 1 : 0))}
                        aria-label={`Enlarge ${image.alt_text ?? 'screenshot'}`}
                        className="group overflow-hidden rounded-xl border border-neutral-900/[0.08] bg-white"
                      >
                        <img
                          src={image.url}
                          alt={image.alt_text ?? `${name} screenshot`}
                          loading="lazy"
                          decoding="async"
                          className="aspect-video w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>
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
      <ImageLightbox images={gallery} index={lightbox} onChange={onLightboxChange} />
    </>
  )
}
