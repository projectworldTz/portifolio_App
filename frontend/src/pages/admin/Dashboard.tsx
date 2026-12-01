import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { FaDiagramProject, FaBoxOpen, FaEnvelope, FaQuoteLeft, FaArrowRight } from 'react-icons/fa6'
import { useFetch } from '@/hooks/useFetch'
import { listProjects } from '@/services/projects'
import { listProducts } from '@/services/products'
import { listMessages } from '@/services/messages'
import { listTestimonials } from '@/services/testimonials'
import { getAnalyticsDashboard } from '@/services/analytics'

const nf = new Intl.NumberFormat('en')

export default function Dashboard() {
  const { data: projects } = useFetch(() => listProjects(), [])
  const { data: products } = useFetch(() => listProducts(), [])
  const { data: messages } = useFetch(() => listMessages(), [])
  const { data: testimonials } = useFetch(() => listTestimonials(), [])
  const { data: analytics, error: analyticsError } = useFetch(() => getAnalyticsDashboard({}), [])

  const unreadCount = messages?.filter((m) => !m.is_read).length ?? 0

  const cards = [
    { label: 'Projects', value: projects?.length ?? '—', icon: FaDiagramProject, to: '/admin/projects' },
    { label: 'Products', value: products?.length ?? '—', icon: FaBoxOpen, to: '/admin/products' },
    { label: 'Testimonials', value: testimonials?.length ?? '—', icon: FaQuoteLeft, to: '/admin/testimonials' },
    { label: 'Unread Messages', value: unreadCount, icon: FaEnvelope, to: '/admin/messages' },
  ]

  return (
    <>
      <Helmet>
        <title>Dashboard | Admin</title>
      </Helmet>

      <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Dashboard</h1>
      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">Overview of your portfolio content.</p>

      <section aria-labelledby="visitors-title" className="mt-6 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 to-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="visitors-title" className="text-sm font-semibold text-neutral-900">Portfolio visitors</h2>
          <Link to="/admin/analytics" className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700">
            Full analytics <FaArrowRight size={11} />
          </Link>
        </div>
        {analyticsError ? (
          <p className="mt-4 text-sm text-neutral-500">Visitor statistics are unavailable. Run the latest database migration to enable analytics.</p>
        ) : (
          <dl className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: 'Today', value: analytics?.overview.today },
              { label: 'This week', value: analytics?.overview.this_week },
              { label: 'This month', value: analytics?.overview.this_month },
              { label: 'All time', value: analytics?.overview.total_visits, hint: analytics ? `${nf.format(analytics.overview.unique_visitors)} unique visitors` : undefined },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs font-medium text-neutral-500">{stat.label}</dt>
                <dd className="mt-1 text-3xl font-semibold tabular-nums tracking-tight text-neutral-950">{stat.value === undefined ? '—' : nf.format(stat.value)}</dd>
                {stat.hint && <dd className="text-xs text-neutral-500">{stat.hint}</dd>}
              </div>
            ))}
          </dl>
        )}
      </section>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            to={card.to}
            className="rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
          >
            <card.icon size={20} className="text-indigo-600 dark:text-indigo-400" />
            <p className="mt-4 text-3xl font-bold text-neutral-900 dark:text-white">{card.value}</p>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{card.label}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
