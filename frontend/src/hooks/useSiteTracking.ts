import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { trackEvent, trackPageView } from '@/services/analytics'

/** Records a page view on every client-side route change. */
export function usePageViewTracking(): void {
  const { pathname } = useLocation()

  useEffect(() => {
    // Defer so analytics never competes with rendering the new page.
    const handle = window.setTimeout(() => trackPageView(pathname), 300)
    return () => window.clearTimeout(handle)
  }, [pathname])
}

/** Scrolls to `#hash` targets after navigation, and to the top on plain route changes. */
export function useHashScroll(): void {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }

    let attempts = 0
    let handle = 0
    const scroll = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (attempts++ < 20) {
        handle = window.setTimeout(scroll, 50)
      }
    }
    scroll()
    return () => window.clearTimeout(handle)
  }, [pathname, hash])
}

/** Sends a `section_view` event the first time each section is meaningfully visible. */
export function useSectionViewTracking(ids: string[]): void {
  const key = ids.join(',')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const seen = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id
          if (entry.isIntersecting && !seen.has(id)) {
            seen.add(id)
            trackEvent('section_view', id)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.25 },
    )

    key.split(',').forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [key])
}

/** Scroll-spy: returns the id of the section currently in view. */
export function useActiveSection(ids: string[], enabled: boolean): string | null {
  const key = ids.join(',')
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) {
      setActive(null)
      return
    }
    const onScroll = () => {
      const offset = 140
      let current: string | null = null
      for (const id of key.split(',')) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top - offset <= 0) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [key, enabled, setActive])

  return active
}
