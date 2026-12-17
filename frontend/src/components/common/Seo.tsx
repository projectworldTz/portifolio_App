import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { useSiteData } from '@/contexts/SiteDataContext'
import { PROFILE } from '@/content/profile'

interface SeoProps {
  title: string
  description?: string
  image?: string | null
  /** Use `title` as-is instead of appending the brand name. */
  rawTitle?: boolean
  type?: 'website' | 'profile' | 'article'
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  /** Keep this page out of search results (e.g. not-found and utility pages). */
  noindex?: boolean
}

export const SITE_NAME = 'ProjectWorldTZ'
const SITE_URL = PROFILE.portfolioUrl.replace(/\/$/, '')
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`
const DEFAULT_DESCRIPTION =
  'ProjectWorldTZ provides custom software development, business management systems, school management software, POS solutions and technical training in Dar es Salaam, Tanzania.'

/** Social crawlers need absolute image URLs. */
function absoluteUrl(url: string): string {
  if (/^https?:\/\//.test(url)) return url
  return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`
}

export default function Seo({ title, description, image, rawTitle = false, type = 'website', jsonLd, noindex = false }: SeoProps) {
  const { settings } = useSiteData()
  const { pathname } = useLocation()

  const fullTitle = rawTitle ? title : `${title} | ${SITE_NAME}`
  const metaDescription = description ?? settings?.meta_description ?? DEFAULT_DESCRIPTION
  const ogImage = absoluteUrl(image ?? settings?.photo ?? settings?.logo ?? DEFAULT_IMAGE)
  const canonical = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/$/, '') + '/'}`
  const jsonLdBlocks = jsonLd === undefined ? [] : Array.isArray(jsonLd) ? jsonLd : [jsonLd]

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={canonical} />
      <meta name="author" content={PROFILE.name} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />

      {jsonLdBlocks.map((block, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  )
}
