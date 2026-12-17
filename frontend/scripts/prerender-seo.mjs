// Writes a head-complete index.html for each public page into dist/, so crawlers and
// link-preview bots (which don't run JavaScript) see the correct title, description,
// canonical, social tags and structured data. The React app still runs on top and
// react-helmet-async takes over these tags in the browser (see src/main.tsx).
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const SITE = 'https://projectworldtz.com'
const API = (process.env.SEO_API_URL ?? `${SITE}/api`).replace(/\/$/, '')
const DEFAULT_IMAGE = `${SITE}/og-image.jpg`

const routes = JSON.parse(await readFile(join(ROOT, 'src/content/seo-routes.json'), 'utf8'))
const template = await readFile(join(DIST, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const plain = (s) => String(s ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
const canonicalFor = (path) => `${SITE}${path === '/' ? '/' : path.replace(/\/$/, '') + '/'}`

function headFor({ title, description, path, image = DEFAULT_IMAGE, type = 'website', jsonLd = [] }) {
  const url = canonicalFor(path)
  const attr = 'data-prerender'
  const lines = [
    `<title ${attr}>${esc(title)}</title>`,
    `<meta ${attr} name="description" content="${esc(description)}" />`,
    `<meta ${attr} name="robots" content="index, follow, max-image-preview:large" />`,
    `<link ${attr} rel="canonical" href="${url}" />`,
    `<meta ${attr} property="og:type" content="${type}" />`,
    `<meta ${attr} property="og:site_name" content="ProjectWorldTZ" />`,
    `<meta ${attr} property="og:locale" content="en_US" />`,
    `<meta ${attr} property="og:title" content="${esc(title)}" />`,
    `<meta ${attr} property="og:description" content="${esc(description)}" />`,
    `<meta ${attr} property="og:url" content="${url}" />`,
    `<meta ${attr} property="og:image" content="${esc(image)}" />`,
    `<meta ${attr} name="twitter:card" content="summary_large_image" />`,
    `<meta ${attr} name="twitter:title" content="${esc(title)}" />`,
    `<meta ${attr} name="twitter:description" content="${esc(description)}" />`,
    `<meta ${attr} name="twitter:image" content="${esc(image)}" />`,
    ...jsonLd.map((block) => `<script ${attr} type="application/ld+json">${JSON.stringify(block).replace(/</g, '\\u003c')}</script>`),
  ]
  return lines.map((line) => `    ${line}`).join('\n')
}

function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalFor(item.path),
    })),
  }
}

async function writePage(path, head) {
  const html = template.replace('</head>', `${head}\n  </head>`)
  const file = path === '/' ? join(DIST, 'index.html') : join(DIST, path.replace(/^\//, ''), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`[prerender] ${path === '/' ? '/' : path.replace(/\/$/, '') + '/'}`)
}

async function fetchList(name) {
  try {
    const res = await fetch(`${API}/${name}`, { headers: { Accept: 'application/json' } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const body = await res.json()
    return Array.isArray(body) ? body : (body.data ?? [])
  } catch (error) {
    console.warn(`[prerender] skipped ${name}: ${error.message}`)
    return []
  }
}

for (const [path, meta] of Object.entries(routes)) {
  const title = meta.rawTitle ? meta.title : `${meta.title} | ProjectWorldTZ`
  await writePage(path, headFor({ title, description: meta.description, path }))
}

for (const project of await fetchList('projects')) {
  const path = `/projects/${project.slug}`
  const title = `${project.title} — case study | ProjectWorldTZ`
  const description = plain(project.short_description) || routes['/projects'].description
  await writePage(path, headFor({
    title,
    description,
    path,
    image: project.thumbnail ?? DEFAULT_IMAGE,
    type: 'article',
    jsonLd: [breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
      { name: project.title, path },
    ])],
  }))
}

for (const product of await fetchList('products')) {
  const path = `/products/${product.slug}`
  const title = `${product.name} | ProjectWorldTZ`
  const description = plain(product.short_description) || routes['/products'].description
  await writePage(path, headFor({
    title,
    description,
    path,
    image: product.thumbnail ?? DEFAULT_IMAGE,
    jsonLd: [breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      { name: product.name, path },
    ])],
  }))
}
