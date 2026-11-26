import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { business } from './data/business'
import seoPages from './data/seoPages.json'

const siteOrigin = 'https://www.renukatailors.in'
const socialImage = `${siteOrigin}/images/hero-purple-saree-1920.webp`

type PageMetadata = { title: string; description: string }
const pages = Object.fromEntries(
  seoPages.map(({ path, title, description }) => [path, { title, description }]),
) as Record<string, PageMetadata>

export function SeoHead() {
  const { pathname } = useLocation()
  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const canonicalPath = normalizedPath === '/gallery' ? '/collections' : normalizedPath
    const isNotFound = !pages[canonicalPath]
    const metadata = pages[canonicalPath] ?? {
      title: `Page Not Found | ${business.name.value}`,
      description: 'The requested page could not be found.',
    }
    const canonicalUrl = `${siteOrigin}${canonicalPath}`
    document.title = metadata.title

    const setMeta = (selector: string, attribute: string, value: string, create: () => HTMLMetaElement) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector)
      if (!element) { element = create(); document.head.append(element) }
      element.setAttribute(attribute, value)
    }

    setMeta('meta[name="description"]', 'content', metadata.description, () => Object.assign(document.createElement('meta'), { name: 'description' }))
    setMeta('meta[property="og:title"]', 'content', metadata.title, () => Object.assign(document.createElement('meta'), { property: 'og:title' }))
    setMeta('meta[property="og:description"]', 'content', metadata.description, () => Object.assign(document.createElement('meta'), { property: 'og:description' }))
    setMeta('meta[property="og:site_name"]', 'content', 'Renuka Tailors', () => Object.assign(document.createElement('meta'), { property: 'og:site_name' }))
    setMeta('meta[property="og:type"]', 'content', canonicalPath.startsWith('/blog/') ? 'article' : 'website', () => Object.assign(document.createElement('meta'), { property: 'og:type' }))
    setMeta('meta[property="og:image"]', 'content', socialImage, () => Object.assign(document.createElement('meta'), { property: 'og:image' }))
    setMeta('meta[property="og:image:alt"]', 'content', "Renuka Tailors women's wear and tailoring in Meerut", () => Object.assign(document.createElement('meta'), { property: 'og:image:alt' }))
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image', () => Object.assign(document.createElement('meta'), { name: 'twitter:card' }))
    setMeta('meta[name="twitter:title"]', 'content', metadata.title, () => Object.assign(document.createElement('meta'), { name: 'twitter:title' }))
    setMeta('meta[name="twitter:description"]', 'content', metadata.description, () => Object.assign(document.createElement('meta'), { name: 'twitter:description' }))
    setMeta('meta[name="twitter:image"]', 'content', socialImage, () => Object.assign(document.createElement('meta'), { name: 'twitter:image' }))
    setMeta('meta[name="twitter:image:alt"]', 'content', "Renuka Tailors women's wear and tailoring in Meerut", () => Object.assign(document.createElement('meta'), { name: 'twitter:image:alt' }))
    setMeta('meta[property="og:url"]', 'content', isNotFound ? siteOrigin : canonicalUrl, () => Object.assign(document.createElement('meta'), { property: 'og:url' }))
    setMeta('meta[name="robots"]', 'content', isNotFound ? 'noindex, nofollow' : 'index, follow', () => Object.assign(document.createElement('meta'), { name: 'robots' }))

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (isNotFound) {
      canonical?.remove()
    } else {
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical) }
      canonical.href = canonicalUrl
    }

    document.head.querySelector('#renuka-business-schema')?.remove()
    if (!isNotFound) {
      const schema = document.createElement('script')
      schema.id = 'renuka-business-schema'
      schema.type = 'application/ld+json'
      schema.textContent = JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Tailor', '@id': `${siteOrigin}/#business`,
        name: business.name.value, url: siteOrigin, description: business.category.value,
        telephone: `+91${business.phone.value}`,
        address: { '@type': 'PostalAddress', streetAddress: business.address.value, addressLocality: 'Meerut', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
        geo: { '@type': 'GeoCoordinates', latitude: business.coordinates.latitude, longitude: business.coordinates.longitude },
        sameAs: [business.mapsUrl.value, business.justdialUrl.value],
      })
      document.head.append(schema)
    }
  }, [pathname])
  return null
}
