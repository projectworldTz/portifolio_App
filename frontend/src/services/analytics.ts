/**
 * First-party, privacy-conscious analytics client.
 *
 * - Visitors get a random anonymous ID (localStorage). No cookies, no IPs, no
 *   personal data, never any form contents.
 * - A "visit" is a session that ends after 30 minutes of inactivity, so page
 *   refreshes do not count as new visits or new visitors.
 * - Honours Do Not Track / Global Privacy Control and skips automated browsers.
 * - Every call is fire-and-forget: analytics failures can never break the site.
 */
import api from './api'

const VISITOR_KEY = 'pwtz.analytics.visitor'
const SESSION_KEY = 'pwtz.analytics.session'
const SESSION_TIMEOUT_MS = 30 * 60 * 1000
const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? '/api'

export type AnalyticsEventName =
  | 'cv_download'
  | 'contact_click'
  | 'whatsapp_click'
  | 'github_click'
  | 'email_click'
  | 'demo_click'
  | 'section_view'
  | 'contact_submit'

export type PageType =
  | 'home'
  | 'about'
  | 'projects'
  | 'project'
  | 'services'
  | 'contact'
  | 'cv'
  | 'products'
  | 'product'
  | 'other'

interface SessionState {
  id: string
  lastSeen: number
}

let lastTracked: { path: string; at: number } | null = null
let currentView: { id: number; visitorId: string; startedAt: number; activeMs: number; visibleSince: number | null } | null = null
let listenersBound = false

function isTrackingAllowed(): boolean {
  if (typeof window === 'undefined') return false
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean; msDoNotTrack?: string }
  if (nav.webdriver) return false
  if (nav.globalPrivacyControl) return false
  if (nav.doNotTrack === '1' || nav.msDoNotTrack === '1' || (window as Window & { doNotTrack?: string }).doNotTrack === '1') return false
  return true
}

function randomId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}-${Math.random().toString(36).slice(2, 12)}`
}

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage unavailable (private mode / blocked) — fall back to in-memory IDs.
  }
}

let memoryVisitor: string | null = null
let memorySession: SessionState | null = null

function getVisitorId(): string {
  const stored = readStorage(VISITOR_KEY) ?? memoryVisitor
  if (stored) return stored
  const id = randomId()
  memoryVisitor = id
  writeStorage(VISITOR_KEY, id)
  return id
}

/** Returns the current session, starting a new one after 30 minutes of inactivity. */
function touchSession(): { id: string; isNew: boolean } {
  const now = Date.now()
  let session: SessionState | null = memorySession
  const raw = readStorage(SESSION_KEY)
  if (raw) {
    try {
      session = JSON.parse(raw) as SessionState
    } catch {
      session = null
    }
  }

  const isNew = !session || now - session.lastSeen > SESSION_TIMEOUT_MS
  const next: SessionState = { id: isNew || !session ? randomId() : session.id, lastSeen: now }
  memorySession = next
  writeStorage(SESSION_KEY, JSON.stringify(next))
  return { id: next.id, isNew }
}

function currentSessionId(): string {
  return touchSession().id
}

function post(path: string, body: unknown): Promise<Response | null> {
  return fetch(`${API_URL}${path}`, {
    method: 'POST',
    keepalive: true,
    credentials: 'omit',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  }).catch(() => null)
}

function flushEngagement(): void {
  if (!currentView) return
  const view = currentView
  const activeMs = view.activeMs + (view.visibleSince ? Date.now() - view.visibleSince : 0)
  const seconds = Math.round(activeMs / 1000)
  if (seconds > 0) {
    void post('/analytics/engagement', { id: view.id, visitor_id: view.visitorId, seconds })
  }
}

function bindLifecycleListeners(): void {
  if (listenersBound) return
  listenersBound = true

  document.addEventListener('visibilitychange', () => {
    if (!currentView) return
    if (document.visibilityState === 'hidden') {
      if (currentView.visibleSince) {
        currentView.activeMs += Date.now() - currentView.visibleSince
        currentView.visibleSince = null
      }
      flushEngagement()
    } else {
      currentView.visibleSince = Date.now()
    }
  })

  window.addEventListener('pagehide', flushEngagement)
}

export function pageTypeForPath(pathname: string): { type: PageType; label?: string } {
  if (pathname === '/' || pathname === '') return { type: 'home' }
  if (pathname === '/cv') return { type: 'cv' }
  if (pathname === '/about') return { type: 'about' }
  if (pathname === '/projects') return { type: 'projects' }
  if (pathname.startsWith('/projects/')) return { type: 'project', label: decodeURIComponent(pathname.split('/')[2] ?? '') }
  if (pathname === '/services') return { type: 'services' }
  if (pathname === '/contact') return { type: 'contact' }
  if (pathname === '/products') return { type: 'products' }
  if (pathname.startsWith('/products/')) return { type: 'product', label: decodeURIComponent(pathname.split('/')[2] ?? '') }
  return { type: 'other' }
}

/** Records a page view. Safe to call on every route change; duplicates are ignored. */
export function trackPageView(pathname: string, label?: string): void {
  try {
    if (!isTrackingAllowed() || pathname.startsWith('/admin')) return

    // React StrictMode and quick re-renders can fire twice for one navigation.
    const now = Date.now()
    if (lastTracked && lastTracked.path === pathname && now - lastTracked.at < 1500) return
    lastTracked = { path: pathname, at: now }

    bindLifecycleListeners()
    flushEngagement()
    currentView = null

    const visitorId = getVisitorId()
    const session = touchSession()
    const page = pageTypeForPath(pathname)

    void post('/analytics/pageview', {
      visitor_id: visitorId,
      session_id: session.id,
      path: pathname.slice(0, 255),
      page_type: page.type,
      page_label: (label ?? page.label)?.slice(0, 160) || undefined,
      referrer: session.isNew && document.referrer ? document.referrer.slice(0, 1000) : undefined,
      new_session: session.isNew,
    })
      .then((response) => (response && response.status === 201 ? response.json() : null))
      .then((data: { id?: number } | null) => {
        if (data?.id) {
          currentView = {
            id: data.id,
            visitorId,
            startedAt: Date.now(),
            activeMs: 0,
            visibleSince: document.visibilityState === 'visible' ? Date.now() : null,
          }
        }
      })
      .catch(() => undefined)
  } catch {
    // Never let analytics break the page.
  }
}

/** Records an interaction such as a CV download or WhatsApp click. */
export function trackEvent(name: AnalyticsEventName, label?: string): void {
  try {
    if (!isTrackingAllowed()) return
    void post('/analytics/event', {
      visitor_id: getVisitorId(),
      session_id: currentSessionId(),
      name,
      label: label?.slice(0, 160),
      path: window.location.pathname.slice(0, 255),
    })
  } catch {
    // ignore
  }
}

/** Classifies an outbound link so call sites can track clicks without extra wiring. */
export function eventForHref(href: string | undefined | null): AnalyticsEventName | null {
  if (!href) return null
  const lower = href.toLowerCase()
  if (lower.includes('wa.me') || lower.includes('whatsapp')) return 'whatsapp_click'
  if (lower.includes('github.com')) return 'github_click'
  if (lower.startsWith('mailto:')) return 'email_click'
  if (lower.endsWith('.pdf') || lower.includes('/cv/')) return 'cv_download'
  return null
}

// ---------- Public summary & admin dashboard ----------

export interface PublicAnalyticsSummary {
  total_visits: number
  unique_visitors: number
}

export async function getPublicSummary(): Promise<PublicAnalyticsSummary> {
  const { data } = await api.get<PublicAnalyticsSummary>('/analytics/summary')
  return data
}

export interface BreakdownItem {
  label: string
  value: number
}

export interface DailyPoint {
  date: string
  visits: number
  visitors: number
  page_views: number
}

export interface AnalyticsDashboard {
  range: { from: string; to: string; timezone: string }
  overview: {
    total_visits: number
    unique_visitors: number
    total_page_views: number
    today: number
    this_week: number
    this_month: number
  }
  period: {
    visits: number
    unique_visitors: number
    page_views: number
    returning_visitors: number
    previous_visits: number
    growth_percent: number | null
    avg_engagement_seconds: number | null
    pages_per_visit: number
  }
  daily: DailyPoint[]
  devices: BreakdownItem[]
  browsers: BreakdownItem[]
  operating_systems: BreakdownItem[]
  countries: BreakdownItem[]
  sources: BreakdownItem[]
  referrers: BreakdownItem[]
  page_types: BreakdownItem[]
  top_pages: BreakdownItem[]
  top_projects: BreakdownItem[]
  sections: BreakdownItem[]
  events: Record<string, number>
}

export async function getAnalyticsDashboard(params: { from?: string; to?: string }): Promise<AnalyticsDashboard> {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const { data } = await api.get<AnalyticsDashboard>('/analytics/dashboard', { params: { ...params, timezone } })
  return data
}
