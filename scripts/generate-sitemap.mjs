import { mkdir, writeFile } from 'node:fs/promises'

const siteUrl = 'https://www.renukatailors.in'

// Keep this list aligned with the explicit public routes in src/App.tsx.
// /gallery is intentionally omitted because it redirects to /collections.
const routes = [
  '/', '/about', '/services', '/services/womens-wear', '/services/professional-tailoring',
  '/services/salwar-suits', '/services/saree-blouses', '/services/embroidery', '/services/fashion-design',
  '/services/lehengas', '/services/gowns-dresses',
  '/collections', '/collections/blouse', '/collections/lehenga', '/collections/gown',
  '/collections/salwar-kameez', '/collections/kurti', '/collections/bridal-wear',
  '/collections/designer-wear', '/collections/suit', '/pricing', '/testimonials', '/faq',
  '/blog', '/blog/prepare-for-a-blouse-fitting', '/blog/plan-a-tailoring-visit',
  '/blog/choosing-embroidery-details', '/blog/use-a-style-reference-well',
  '/appointment', '/contact', '/location', '/privacy', '/terms',
]

if (new Set(routes).size !== routes.length) {
  throw new Error('Sitemap route list contains duplicate paths.')
}

const escapeXml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;')

const urls = routes.map((route) => {
  if (!route.startsWith('/') || route.includes('?') || route.includes('#')) {
    throw new Error(`Invalid sitemap route: ${route}`)
  }
  const url = new URL(route, siteUrl)
  if (url.origin !== siteUrl || url.pathname !== route) {
    throw new Error(`Sitemap route is not a canonical same-origin path: ${route}`)
  }
  return `  <url><loc>${escapeXml(url.href)}</loc></url>`
}).join('\n')

await mkdir('dist', { recursive: true })
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
console.log(`Generated sitemap.xml with ${routes.length} URLs.`)
