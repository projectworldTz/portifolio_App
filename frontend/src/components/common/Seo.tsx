import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { useSiteData } from '@/contexts/SiteDataContext'
import { PROFILE } from '@/content/profile'

interface SeoProps {
  title: string
  description?: string
  image?: string | null
  /** Use `title` as-is instead of appending the site name. */
  rawTitle?: boolean
  type?: 'website' | 'profile' | 'article'
  jsonLd?: Record<string, unknown>
}

const DEFAULT_DESCRIPTION =
  'Kelvin Leonard Mikida — Software Developer, Systems Analyst and Business Technology Professional in Dar es Salaam, Tanzania. Business management systems, web applications, process automation and technical training.'

export default function Seo({ title, description, image, rawTitle = false, type = 'website', jsonLd }: SeoProps) {
  const { settings } = useSiteData()
  const { pathname } = useLocation()

  const fullTitle = rawTitle ? title : `${title} | ${PROFILE.name}`
  const metaDescription = description ?? settings?.meta_description ?? DEFAULT_DESCRIPTION
  const ogImage = image ?? settings?.photo ?? settings?.logo ?? undefined
  const canonical = `${PROFILE.portfolioUrl.replace(/\/$/, '')}${pathname === '/' ? '/' : pathname}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonical} />
      <meta name="author" content={PROFILE.name} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={`${PROFILE.name} · ProjectWorldTZ`} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonical} />
      {ogImage && <meta property="og:image" content={ogImage} />}

      <meta name="twitter:card" content={ogImage ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
