import { useEffect, useState } from 'react'
import { listProjects } from '@/services/projects'
import type { Project } from '@/types'

let cache: Project[] | null = null
let inflight: Promise<Project[]> | null = null

function load(): Promise<Project[]> {
  if (cache) return Promise.resolve(cache)
  if (!inflight) {
    inflight = listProjects({ sort: 'featured' })
      .then((projects) => {
        cache = projects
        return projects
      })
      .finally(() => {
        inflight = null
      })
  }
  return inflight
}

/** Published projects, fetched once and shared between sections on the page. */
export function useProjects(): { projects: Project[] | null; isLoading: boolean; error: unknown } {
  const [projects, setProjects] = useState<Project[] | null>(cache)
  const [error, setError] = useState<unknown>(null)
  const [isLoading, setIsLoading] = useState(!cache)

  useEffect(() => {
    if (cache) return
    let cancelled = false
    load()
      .then((data) => !cancelled && setProjects(data))
      .catch((err) => !cancelled && setError(err))
      .finally(() => !cancelled && setIsLoading(false))
    return () => {
      cancelled = true
    }
  }, [])

  return { projects, isLoading, error }
}

/** Software projects shown in the portfolio: featured ones when any exist. */
export function showcaseProjects(projects: Project[] | null): Project[] {
  const list = projects ?? []
  const featured = list.filter((project) => project.is_featured)
  return featured.length > 0 ? featured : list
}
