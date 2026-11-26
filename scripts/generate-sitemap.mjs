import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const siteUrl = 'https://www.renukatailors.in'
const pages = JSON.parse(await readFile(new URL('../src/data/seoPages.json', import.meta.url), 'utf8'))
const routes = pages.map(({ path }) => path)

if (new Set(routes).size !== routes.length) {
  throw new Error('SEO route metadata contains duplicate paths.')
}

const escapeXml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;')

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;')

const urls = pages.map(({ path }) => {
  if (!path.startsWith('/') || path.includes('?') || path.includes('#')) {
    throw new Error(`Invalid SEO route path: ${path}`)
  }
  const url = new URL(path, siteUrl)
  if (url.origin !== siteUrl || url.pathname !== path) {
    throw new Error(`SEO route is not a canonical same-origin path: ${path}`)
  }
  return `  <url><loc>${escapeXml(url.href)}</loc></url>`
}).join('\n')

const routeFileName = (path) => path === '/'
  ? 'dist/index.html'
  : `dist/__seo/${path.slice(1).replaceAll('/', '__')}.html`

const vercel = JSON.parse(await readFile('vercel.json', 'utf8'))
const rewrites = new Map(vercel.rewrites.map(({ source, destination }) => [source, destination]))
const redirects = new Map(vercel.redirects.map(({ source, destination, permanent }) => [source, { destination, permanent }]))
for (const page of pages.filter(({ path }) => path !== '/')) {
  const expectedDestination = `/${routeFileName(page.path).slice('dist/'.length)}`
  if (rewrites.get(page.path) !== expectedDestination) {
    throw new Error(`vercel.json must rewrite ${page.path} to ${expectedDestination}.`)
  }
}
if (rewrites.has('/gallery') || redirects.get('/gallery')?.destination !== '/collections' || !redirects.get('/gallery')?.permanent) {
  throw new Error('The /gallery alias must permanently redirect to /collections.')
}

const replaceRequired = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) throw new Error(`Built index.html is missing the ${label} tag.`)
  return html.replace(pattern, replacement)
}

const renderRouteHead = (template, page) => {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const canonical = `${siteUrl}${page.path}`
  const socialImage = `${siteUrl}/images/hero-purple-saree-1920.webp`
  const type = page.path.startsWith('/blog/') ? 'article' : 'website'
  let html = template
  html = replaceRequired(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, 'title')
  html = replaceRequired(html, /<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${description}" />`, 'description')
  html = replaceRequired(html, /<meta name="robots" content="[^"]*"\s*\/>/, '<meta name="robots" content="index, follow" />', 'robots')
  html = replaceRequired(html, /<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`, 'canonical')
  html = replaceRequired(html, /<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${type}" />`, 'Open Graph type')
  html = replaceRequired(html, /<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${title}" />`, 'Open Graph title')
  html = replaceRequired(html, /<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${description}" />`, 'Open Graph description')
  html = replaceRequired(html, /<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`, 'Open Graph URL')
  html = replaceRequired(html, /<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${socialImage}" />`, 'Open Graph image')
  html = replaceRequired(html, /<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${title}" />`, 'Twitter title')
  html = replaceRequired(html, /<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${description}" />`, 'Twitter description')
  html = replaceRequired(html, /<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${socialImage}" />`, 'Twitter image')
  return html
}

const template = await readFile('dist/index.html', 'utf8')
for (const page of pages) {
  const outputPath = routeFileName(page.path)
  await mkdir(dirname(outputPath), { recursive: true })
  await writeFile(outputPath, renderRouteHead(template, page))
}

await mkdir('dist', { recursive: true })
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
console.log(`Generated ${routes.length} route-specific HTML heads, sitemap.xml, and robots.txt.`)
