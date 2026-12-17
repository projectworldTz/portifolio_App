import { PROFILE } from '@/content/profile'

const SITE_URL = PROFILE.portfolioUrl.replace(/\/$/, '')

/** schema.org BreadcrumbList for a page. The last item is the current page. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}
