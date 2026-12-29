import { VERNO_SITE_URL } from '@/data/verno'

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${VERNO_SITE_URL}/sitemap.xml`,
    host: VERNO_SITE_URL,
  }
}
