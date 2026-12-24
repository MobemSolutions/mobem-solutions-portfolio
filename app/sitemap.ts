import type { MetadataRoute } from 'next'
import { PRICING, TRADES } from '@/lib/automation-content'
import { ARTICLES } from '@/lib/articles'
import { TOOL_PAGES } from '@/lib/tools-content'

const BASE_URL = 'https://mobem-solutions.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE_URL}/methode`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/a-propos`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/metiers`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    ...TRADES.map((t) => ({ url: `${BASE_URL}${t.href}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.95 })),
    { url: `${BASE_URL}/sites-internet`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/automatisation-nantes`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/ressources`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    ...ARTICLES.map((a) => ({ url: `${BASE_URL}/ressources/${a.slug}`, lastModified: new Date(a.date), changeFrequency: 'monthly' as const, priority: 0.75 })),
    { url: `${BASE_URL}/outils`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    ...TOOL_PAGES.map((t) => ({ url: `${BASE_URL}/outils/${t.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...PRICING.map((p) => ({ url: `${BASE_URL}${p.href}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
}
