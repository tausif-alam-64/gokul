import { restaurant } from '@/lib/data'

export default function sitemap() {
  const routes = ['', '/menu', '/bulk-orders', '/about', '/visit', '/faq']

  return routes.map((route) => ({
    url: `${restaurant.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/menu' || route === '/bulk-orders' ? 0.9 : 0.7,
  }))
}
