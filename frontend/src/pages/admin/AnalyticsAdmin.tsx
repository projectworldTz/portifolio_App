import { useMemo, useRef, useState, type ReactNode } from 'react'
import { Helmet } from 'react-helmet-async'
import { FaArrowTrendDown, FaArrowTrendUp, FaTable, FaChartArea, FaRotateRight } from 'react-icons/fa6'
import { useFetch } from '@/hooks/useFetch'
import { getAnalyticsDashboard, type AnalyticsDashboard, type BreakdownItem, type DailyPoint } from '@/services/analytics'

// ---------- helpers ----------

const nf = new Intl.NumberFormat('en')

function isoDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function daysAgo(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return isoDate(d)
}

function formatDuration(seconds: number | null): string {
  if (seconds === null) return '—'
  if (seconds < 60) return `${seconds}s`
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return s ? `${m}m ${s}s` : `${m}m`
}

const PRESETS = [
  { id: '7d', label: '7 days', days: 7 },
  { id: '30d', label: '30 days', days: 30 },
  { id: '90d', label: '90 days', days: 90 },
  { id: '12m', label: '12 months', days: 365 },
] as const

type Granularity = 'day' | 'week' | 'month'
type Metric = 'visits' | 'visitors' | 'page_views'

const METRIC_LABELS: Record<Metric, string> = { visits: 'Visits', visitors: 'Unique visitors', page_views: 'Page views' }

const PAGE_TYPE_LABELS: Record<string, string> = {
  home: 'Homepage',
  about: 'About page',
  projects: 'Projects page',
  project: 'Individual projects',
  services: 'Services page',
  contact: 'Contact page',
  cv: 'Printable CV',
  products: 'Products',
  product: 'Product pages',
  other: 'Other',
}

const SECTION_LABELS: Record<string, string> = {
  about: 'Profile / About',
  experience: 'Experience (CV)',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  services: 'Services',
  contact: 'Contact',
}

const SOURCE_LABELS: Record<string, string> = {
  direct: 'Direct',
  search: 'Search engines',
  social: 'Social networks',
  external: 'Other websites',
  internal: 'Internal',
}

const EVENT_LABELS: Record<string, string> = {
  cv_download: 'CV downloads',
  contact_click: 'Contact clicks',
  whatsapp_click: 'WhatsApp clicks',
  github_click: 'GitHub clicks',
  email_click: 'Email clicks',
  demo_click: 'Live demo clicks',
  contact_submit: 'Contact form submissions',
}

/** Rolls daily points up into ISO weeks (Mon) or calendar months. */
function aggregate(points: DailyPoint[], granularity: Granularity): DailyPoint[] {
  if (granularity === 'day') return points
  const buckets = new Map<string, DailyPoint>()
  for (const point of points) {
    const d = new Date(`${point.date}T00:00:00`)
    let key: string
    if (granularity === 'week') {
      const monday = new Date(d)
      monday.setDate(d.getDate() - ((d.getDay() + 6) % 7))
      key = isoDate(monday)
    } else {
      key = `${point.date.slice(0, 7)}-01`
    }
    const bucket = buckets.get(key) ?? { date: key, visits: 0, visitors: 0, page_views: 0 }
    bucket.visits += point.visits
    // Visitors can't be de-duplicated client-side across days; this is a sum of daily uniques.
    bucket.visitors += point.visitors
    bucket.page_views += point.page_views
    buckets.set(key, bucket)
  }
  return [...buckets.values()]
}

function labelForBucket(date: string, granularity: Granularity, long = false): string {
  const d = new Date(`${date}T00:00:00`)
  if (granularity === 'month') return d.toLocaleDateString('en', { month: long ? 'long' : 'short', year: 'numeric' })
  const base = d.toLocaleDateString('en', { month: 'short', day: 'numeric', ...(long ? { year: 'numeric' } : {}) })
  return granularity === 'week' ? `Week of ${base}` : long ? d.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : base
}

function niceMax(value: number): number {
  if (value <= 4) return 4
  const magnitude = 10 ** Math.floor(Math.log10(value))
  const steps = [1, 2, 2.5, 5, 10]
  for (const step of steps) {
    const candidate = step * magnitude
    if (candidate >= value) return candidate
  }
  return 10 * magnitude
}

// ---------- building blocks ----------

function Card({ title, subtitle, children, action, className = '' }: { title: string; subtitle?: string; children: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-neutral-500">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function StatTile({ label, value, hint, emphasis = false }: { label: string; value: ReactNode; hint?: ReactNode; emphasis?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 ${emphasis ? 'border-indigo-200 bg-indigo-50/60' : 'border-neutral-200 bg-white'}`}>
      <p className="text-xs font-medium text-neutral-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular-nums tracking-tight text-neutral-950">{value}</p>
      {hint && <div className="mt-1.5 text-xs text-neutral-500">{hint}</div>}
    </div>
  )
}

function BarList({ items, labels, empty = 'No data for this period yet.', total }: { items: BreakdownItem[]; labels?: Record<string, string>; empty?: string; total?: number }) {
  if (items.length === 0) return <p className="py-6 text-center text-sm text-neutral-400">{empty}</p>
  const max = Math.max(...items.map((i) => i.value), 1)
  const sum = total ?? items.reduce((acc, i) => acc + i.value, 0)
  return (
    <ul className="space-y-2.5">
      {items.map((item) => {
        const pct = sum > 0 ? Math.round((item.value / sum) * 100) : 0
        const label = labels?.[item.label] ?? item.label
        return (
          <li key={item.label} className="group" title={`${label}: ${nf.format(item.value)} (${pct}%)`}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate capitalize text-neutral-700">{label}</span>
              <span className="shrink-0 tabular-nums text-neutral-900">
                {nf.format(item.value)} <span className="text-xs text-neutral-400">{pct}%</span>
              </span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-neutral-100">
              <div className="h-full rounded-full bg-indigo-500 transition-[width] duration-500 group-hover:bg-indigo-600" style={{ width: `${Math.max((item.value / max) * 100, 2)}%` }} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/** Single-series area chart with crosshair tooltip and keyboard support. */
function TrafficChart({ points, metric, granularity }: { points: DailyPoint[]; metric: Metric; granularity: Granularity }) {
  const [hover, setHover] = useState<number | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const width = 720
  const height = 240
  const pad = { top: 12, right: 12, bottom: 28, left: 36 }
  const innerW = width - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom
  const values = points.map((p) => p[metric])
  const max = niceMax(Math.max(...values, 0))
  const x = (i: number) => pad.left + (points.length <= 1 ? innerW / 2 : (i / (points.length - 1)) * innerW)
  const y = (v: number) => pad.top + innerH - (v / max) * innerH
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p[metric]).toFixed(1)}`).join(' ')
  const area = points.length ? `${line} L${x(points.length - 1).toFixed(1)},${pad.top + innerH} L${x(0).toFixed(1)},${pad.top + innerH} Z` : ''
  const ticks = [0, max / 2, max]
  const labelEvery = Math.max(1, Math.ceil(points.length / 6))

  const onMove = (clientX: number) => {
    const svg = svgRef.current
    if (!svg || points.length === 0) return
    const rect = svg.getBoundingClientRect()
    const rel = ((clientX - rect.left) / rect.width) * width
    const i = Math.round(((rel - pad.left) / innerW) * (points.length - 1))
    setHover(Math.min(points.length - 1, Math.max(0, i)))
  }

  const hovered = hover !== null ? points[hover] : null

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full touch-pan-y select-none"
        role="img"
        aria-label={`${METRIC_LABELS[metric]} per ${granularity}`}
        tabIndex={0}
        onMouseMove={(e) => onMove(e.clientX)}
        onMouseLeave={() => setHover(null)}
        onTouchMove={(e) => onMove(e.touches[0].clientX)}
        onTouchEnd={() => setHover(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') setHover((h) => Math.min(points.length - 1, (h ?? -1) + 1))
          if (e.key === 'ArrowLeft') setHover((h) => Math.max(0, (h ?? points.length) - 1))
          if (e.key === 'Escape') setHover(null)
        }}
        onBlur={() => setHover(null)}
      >
        <defs>
          <linearGradient id="traffic-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.left} x2={width - pad.right} y1={y(t)} y2={y(t)} stroke="#e5e5e5" strokeDasharray={t === 0 ? undefined : '3 4'} />
            <text x={pad.left - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" className="fill-neutral-400 text-[10px] tabular-nums">
              {nf.format(Math.round(t))}
            </text>
          </g>
        ))}
        {points.map((p, i) =>
          i % labelEvery === 0 || i === points.length - 1 ? (
            <text key={p.date} x={x(i)} y={height - 8} textAnchor={i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle'} className="fill-neutral-400 text-[10px]">
              {labelForBucket(p.date, granularity).replace('Week of ', '')}
            </text>
          ) : null,
        )}
        <path d={area} fill="url(#traffic-fill)" />
        <path d={line} fill="none" stroke="#4f46e5" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {hovered && hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pad.top} y2={pad.top + innerH} stroke="#a3a3a3" strokeDasharray="3 3" />
            <circle cx={x(hover)} cy={y(hovered[metric])} r={5} fill="#4f46e5" stroke="#fff" strokeWidth={2} />
          </g>
        )}
      </svg>
      {hovered && hover !== null && (
        <div
          className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs shadow-lg"
          style={{ left: `clamp(70px, ${(x(hover) / width) * 100}%, calc(100% - 70px))` }}
        >
          <p className="font-medium text-neutral-500">{labelForBucket(hovered.date, granularity, true)}</p>
          <p className="mt-1 text-neutral-900"><span className="font-semibold tabular-nums">{nf.format(hovered.visits)}</span> visits</p>
          <p className="text-neutral-600"><span className="tabular-nums">{nf.format(hovered.visitors)}</span> visitors · <span className="tabular-nums">{nf.format(hovered.page_views)}</span> page views</p>
        </div>
      )}
    </div>
  )
}

function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; label: ReactNode }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg bg-neutral-100 p-0.5">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${value === option.id ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-800'}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

// ---------- page ----------

export default function AnalyticsAdmin() {
  const [preset, setPreset] = useState<string>('30d')
  const [from, setFrom] = useState(daysAgo(29))
  const [to, setTo] = useState(isoDate(new Date()))
  const [reloadKey, setReloadKey] = useState(0)
  const [granularity, setGranularity] = useState<Granularity>('day')
  const [metric, setMetric] = useState<Metric>('visits')
  const [showTable, setShowTable] = useState(false)

  const { data, isLoading, error } = useFetch<AnalyticsDashboard>(() => getAnalyticsDashboard({ from, to }), [from, to, reloadKey])

  const series = useMemo(() => aggregate(data?.daily ?? [], granularity), [data, granularity])

  const choosePreset = (id: string, days: number) => {
    setPreset(id)
    setFrom(daysAgo(days - 1))
    setTo(isoDate(new Date()))
    setGranularity(days > 120 ? 'month' : days > 45 ? 'week' : 'day')
  }

  const growth = data?.period.growth_percent ?? null
  const totalSources = data?.sources.reduce((acc, s) => acc + s.value, 0) ?? 0

  return (
    <>
      <Helmet>
        <title>Analytics | Admin</title>
      </Helmet>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Website analytics</h1>
          <p className="mt-1 text-sm text-neutral-500">Anonymous, first-party visitor statistics for your portfolio.</p>
        </div>
        <button
          type="button"
          onClick={() => setReloadKey((k) => k + 1)}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
        >
          <FaRotateRight size={12} /> Refresh
        </button>
      </div>

      {/* Headline numbers — always all-time / calendar based, independent of the filter. */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile emphasis label="Visits today" value={data ? nf.format(data.overview.today) : '—'} />
        <StatTile label="This week" value={data ? nf.format(data.overview.this_week) : '—'} />
        <StatTile label="This month" value={data ? nf.format(data.overview.this_month) : '—'} />
        <StatTile
          label="All-time visits"
          value={data ? nf.format(data.overview.total_visits) : '—'}
          hint={data ? `${nf.format(data.overview.unique_visitors)} unique visitors · ${nf.format(data.overview.total_page_views)} page views` : undefined}
        />
      </div>

      {/* Filters — one row above the charts */}
      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3">
        <Segmented
          label="Date range"
          value={preset}
          onChange={(id) => {
            const p = PRESETS.find((x) => x.id === id)
            if (p) choosePreset(p.id, p.days)
          }}
          options={PRESETS.map((p) => ({ id: p.id, label: p.label }))}
        />
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <label className="sr-only" htmlFor="analytics-from">From</label>
          <input
            id="analytics-from"
            type="date"
            value={from}
            max={to}
            onChange={(e) => {
              setPreset('custom')
              setFrom(e.target.value)
            }}
            className="rounded-lg border border-neutral-300 px-2.5 py-1.5 text-sm text-neutral-700"
          />
          <span className="text-neutral-400">to</span>
          <label className="sr-only" htmlFor="analytics-to">To</label>
          <input
            id="analytics-to"
            type="date"
            value={to}
            min={from}
            max={isoDate(new Date())}
            onChange={(e) => {
              setPreset('custom')
              setTo(e.target.value)
            }}
            className="rounded-lg border border-neutral-300 px-2.5 py-1.5 text-sm text-neutral-700"
          />
        </div>
        {isLoading && <span className="text-xs text-neutral-400">Loading…</span>}
      </div>

      {error ? (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Analytics could not be loaded. Make sure the latest database migration has run (<code>php artisan migrate</code>).
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            <StatTile
              label="Visits in period"
              value={data ? nf.format(data.period.visits) : '—'}
              hint={
                growth === null ? (
                  'No previous data'
                ) : (
                  <span className={`inline-flex items-center gap-1 font-medium ${growth >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                    {growth >= 0 ? <FaArrowTrendUp size={11} /> : <FaArrowTrendDown size={11} />}
                    {growth >= 0 ? '+' : ''}
                    {growth}% vs previous period
                  </span>
                )
              }
            />
            <StatTile label="Unique visitors" value={data ? nf.format(data.period.unique_visitors) : '—'} />
            <StatTile label="Returning visitors" value={data ? nf.format(data.period.returning_visitors) : '—'} />
            <StatTile label="Page views" value={data ? nf.format(data.period.page_views) : '—'} hint={data ? `${data.period.pages_per_visit} pages / visit` : undefined} />
            <StatTile label="Avg. engagement" value={data ? formatDuration(data.period.avg_engagement_seconds) : '—'} hint="Active time per visit" />
            <StatTile label="CV downloads" value={data ? nf.format(data.events.cv_download ?? 0) : '—'} />
          </div>

          <Card
            className="mt-6"
            title={`${METRIC_LABELS[metric]} over time`}
            subtitle={data ? `${labelForBucket(data.range.from, 'day', true)} – ${labelForBucket(data.range.to, 'day', true)} · ${data.range.timezone}` : undefined}
            action={
              <div className="flex flex-wrap items-center gap-2">
                <Segmented
                  label="Metric"
                  value={metric}
                  onChange={setMetric}
                  options={[
                    { id: 'visits', label: 'Visits' },
                    { id: 'visitors', label: 'Visitors' },
                    { id: 'page_views', label: 'Page views' },
                  ]}
                />
                <Segmented
                  label="Granularity"
                  value={granularity}
                  onChange={setGranularity}
                  options={[
                    { id: 'day', label: 'Daily' },
                    { id: 'week', label: 'Weekly' },
                    { id: 'month', label: 'Monthly' },
                  ]}
                />
                <button
                  type="button"
                  onClick={() => setShowTable((v) => !v)}
                  aria-pressed={showTable}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-2.5 py-1 text-xs font-medium text-neutral-600 hover:bg-neutral-50"
                >
                  {showTable ? <FaChartArea size={11} /> : <FaTable size={11} />} {showTable ? 'Chart' : 'Table'}
                </button>
              </div>
            }
          >
            {!data ? (
              <div className="h-60 animate-pulse rounded-xl bg-neutral-100" />
            ) : showTable ? (
              <div className="max-h-80 overflow-auto">
                <table className="w-full text-left text-sm">
                  <thead className="sticky top-0 bg-white text-xs text-neutral-500">
                    <tr>
                      <th className="py-2 font-medium">Period</th>
                      <th className="py-2 text-right font-medium">Visits</th>
                      <th className="py-2 text-right font-medium">Visitors</th>
                      <th className="py-2 text-right font-medium">Page views</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 tabular-nums">
                    {[...series].reverse().map((p) => (
                      <tr key={p.date}>
                        <td className="py-2 text-neutral-700">{labelForBucket(p.date, granularity, true)}</td>
                        <td className="py-2 text-right text-neutral-900">{nf.format(p.visits)}</td>
                        <td className="py-2 text-right text-neutral-700">{nf.format(p.visitors)}</td>
                        <td className="py-2 text-right text-neutral-700">{nf.format(p.page_views)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <TrafficChart points={series} metric={metric} granularity={granularity} />
            )}
            {granularity !== 'day' && metric === 'visitors' && (
              <p className="mt-3 text-xs text-neutral-400">Weekly/monthly visitor totals are the sum of daily unique visitors.</p>
            )}
          </Card>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card title="Traffic sources" subtitle="How visits started">
              <BarList items={data?.sources ?? []} labels={SOURCE_LABELS} total={totalSources} />
            </Card>
            <Card title="Referring sites" subtitle="Search engines, social networks and external websites">
              <BarList items={data?.referrers ?? []} empty="No referral traffic in this period — visits were direct." />
            </Card>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <Card title="Devices">
              <BarList items={data?.devices ?? []} />
            </Card>
            <Card title="Browsers">
              <BarList items={data?.browsers ?? []} />
            </Card>
            <Card title="Operating systems">
              <BarList items={data?.operating_systems ?? []} />
            </Card>
            <Card title="Countries" subtitle="Only when provided by your hosting/CDN">
              <BarList items={data?.countries ?? []} />
            </Card>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <Card title="Popular pages" subtitle="Page views by page">
              <BarList items={data?.page_types ?? []} labels={PAGE_TYPE_LABELS} />
            </Card>
            <Card title="Homepage sections viewed" subtitle="Counted once per visit">
              <BarList items={data?.sections ?? []} labels={SECTION_LABELS} />
            </Card>
            <Card title="Most viewed projects">
              <BarList items={data?.top_projects ?? []} empty="No project pages viewed in this period." />
            </Card>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card title="Engagement actions" subtitle="Clicks and downloads in this period">
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {Object.entries(EVENT_LABELS).map(([key, label]) => (
                  <div key={key} className="rounded-xl bg-neutral-50 p-3">
                    <dt className="text-xs text-neutral-500">{label}</dt>
                    <dd className="mt-1 text-xl font-semibold tabular-nums text-neutral-900">{nf.format(data?.events[key] ?? 0)}</dd>
                  </div>
                ))}
              </dl>
            </Card>
            <Card title="Top URLs" subtitle="Most visited paths">
              <BarList items={data?.top_pages ?? []} />
            </Card>
          </div>

          <p className="mt-6 text-xs leading-5 text-neutral-400">
            Privacy: visitors are identified by random anonymous IDs only. No IP addresses, cookies, names or form contents are stored. Bots and
            browsers sending Do Not Track / Global Privacy Control are excluded. A visit ends after 30 minutes of inactivity, so refreshes are not
            counted as new visits.
          </p>
        </>
      )}
    </>
  )
}
