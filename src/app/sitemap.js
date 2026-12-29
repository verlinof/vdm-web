import { VERNO_SITE_URL } from '@/data/verno'

export default function sitemap() {
  return [
    {
      url: VERNO_SITE_URL,
      lastModified: new Date('2026-12-22'),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
