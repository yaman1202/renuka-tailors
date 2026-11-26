import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { business } from './data/business'
import { collections } from './data/collections'
import { journalArticles } from './data/articles'

const siteOrigin = 'https://www.renukatailors.in'
const socialImage = `${siteOrigin}/images/hero-purple-saree-1920.webp`

const pages: Record<string, { title: string; description: string }> = {
  '/': { title: "Renuka Tailors | Women's Wear & Tailoring in Meerut", description: 'Established in 1998 by Vijay Gautam. Women’s wear, professional tailoring and embroidery in Meerut.' },
  '/about': { title: 'About Renuka Tailors | Meerut', description: 'Founded by Vijay Gautam in 1998. Happily serving more than 10,000 customers in Meerut.' },
  '/services': { title: 'Tailoring Services | Renuka Tailors Meerut', description: 'Women’s wear, professional tailoring, fashion design and embroidery at Renuka Tailors in Meerut.' },
  '/services/womens-wear': { title: 'Women’s Wear | Renuka Tailors Meerut', description: 'Discuss traditional and contemporary women’s wear with Renuka Tailors in Meerut.' },
  '/services/professional-tailoring': { title: 'Professional Tailoring | Renuka Tailors Meerut', description: 'Discuss tailoring, fit and finishing with Renuka Tailors in Meerut.' },
  '/services/embroidery': { title: 'Embroidery Work | Renuka Tailors Meerut', description: 'Ask Renuka Tailors in Meerut about embroidery work and garment details.' },
  '/services/fashion-design': { title: 'Fashion Design | Renuka Tailors Meerut', description: 'Speak with professional fashion designers at Renuka Tailors in Meerut.' },
  '/services/salwar-suits': { title: 'Salwar Suit Tailoring | Renuka Tailors Meerut', description: 'Discuss salwar suit styles, fabric and finishing with Renuka Tailors in Meerut.' },
  '/services/saree-blouses': { title: 'Saree Blouse Tailoring | Renuka Tailors Meerut', description: 'Discuss blouse fit, neckline and detailing with Renuka Tailors in Meerut.' },
  '/services/lehengas': { title: 'Lehenga Tailoring | Renuka Tailors Meerut', description: 'Discuss lehenga design, fit and finishing with Renuka Tailors in Meerut.' },
  '/services/gowns-dresses': { title: 'Gown and Dress Tailoring | Renuka Tailors Meerut', description: 'Discuss occasion dresses and design options with Renuka Tailors in Meerut.' },
  '/gallery': { title: 'Style References | Renuka Tailors Meerut', description: 'Licensed style-reference photos to help start a design conversation at Renuka Tailors.' },
  '/collections': { title: 'Women’s Wear Collections | Renuka Tailors Meerut', description: 'Browse blouse, lehenga, gown, salwar kameez, kurti, bridal, designer wear and suit style references.' },
  '/pricing': { title: 'Contact for a Quote | Renuka Tailors', description: 'Contact Renuka Tailors in Meerut for current garment and tailoring quotes.' },
  '/privacy': { title: 'Privacy | Renuka Tailors Meerut', description: 'How Renuka Tailors website forms and third-party links handle information.' },
  '/terms': { title: 'Website Terms | Renuka Tailors Meerut', description: 'General information about using the Renuka Tailors website.' },
  '/testimonials': { title: 'Customer Feedback | Renuka Tailors', description: 'Leave an honest Google review or send private feedback directly to Renuka Tailors.' },
  '/contact': { title: 'Contact Renuka Tailors | Meerut', description: `Call, visit or prepare a WhatsApp enquiry for Renuka Tailors at ${business.address.value}.` },
  '/location': { title: 'Location | Renuka Tailors, Meerut', description: `Find Renuka Tailors at ${business.address.value}.` },
  '/appointment': { title: 'Book an Appointment | Renuka Tailors Meerut', description: 'Prepare an appointment request for Renuka Tailors in Meerut through WhatsApp.' },
  '/faq': { title: 'Common Questions | Renuka Tailors Meerut', description: 'Frequently asked questions about Renuka Tailors, services and location.' },
  '/blog': { title: 'Tailoring Notes | Renuka Tailors Meerut', description: 'Practical notes on fittings, design references, embroidery and planning a visit to Renuka Tailors.' },
}

export function SeoHead() {
  const { pathname } = useLocation()
  useEffect(() => {
    const canonicalPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const collectionSlug = canonicalPath.match(/^\/collections\/([^/]+)$/)?.[1]
    const collection = collections.find((item) => item.slug === collectionSlug)
    const articleSlug = canonicalPath.match(/^\/blog\/([^/]+)$/)?.[1]
    const article = journalArticles.find((item) => item.slug === articleSlug)
    const isNotFound = !pages[canonicalPath] && !collection && !article
    const metadata = pages[canonicalPath] ?? (collection
      ? { title: `${collection.title} Style References | Renuka Tailors Meerut`, description: `${collection.intro} Browse licensed visual references from Renuka Tailors in Meerut.` }
      : article
        ? { title: `${article.title} | Journal | Renuka Tailors Meerut`, description: article.summary }
        : { title: `Page Not Found | ${business.name.value}`, description: 'The requested page could not be found.' })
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
    setMeta('meta[property="og:type"]', 'content', article ? 'article' : 'website', () => Object.assign(document.createElement('meta'), { property: 'og:type' }))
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
