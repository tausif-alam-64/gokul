import { restaurant } from '@/lib/data'

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${restaurant.siteUrl}/sitemap.xml`,
  }
}
