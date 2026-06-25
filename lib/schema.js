// ================================================================
// SCHEMA — generates JSON-LD structured data from the same data
// files that power the visible pages, so editing lib/data/*.js
// keeps the structured data in sync automatically.
//
// Why this matters: structured data is what lets Google (and AI
// search tools like ChatGPT/Gemini/Perplexity) understand "this is
// a bakery, here is its address/hours, here is its menu, here are
// its FAQs" without guessing from page text. It is invisible to
// visitors but meaningfully helps local search visibility.
// ================================================================

import { restaurant } from './data/restaurant'
import { menuCategories, menuItems } from './data/menu'
import { faqCategories } from './data/faqs'

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: restaurant.name,
    image: restaurant.heroImage,
    '@id': restaurant.siteUrl,
    url: restaurant.siteUrl,
    telephone: restaurant.phone,
    servesCuisine: ['Indian Sweets', 'Chaat', 'North Indian'],
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: restaurant.address,
      addressLocality: restaurant.city,
      addressRegion: 'Uttar Pradesh',
      postalCode: '274304',
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:45',
        closes: '22:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '07:45',
        closes: '22:30',
      },
    ],
    sameAs: restaurant.instagram ? [`https://instagram.com/${restaurant.instagram}`] : [],
  }
}

export function getMenuSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${restaurant.name} — Full Menu`,
    hasMenuSection: menuCategories
      .filter((cat) => cat.id !== 'all')
      .map((cat) => ({
        '@type': 'MenuSection',
        name: cat.label,
        hasMenuItem: menuItems
          .filter((item) => item.category === cat.id)
          .map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            description: item.description,
            offers: {
              '@type': 'Offer',
              price: item.price.replace(/[^\d.]/g, ''),
              priceCurrency: 'INR',
            },
            suitableForDiet: item.veg ? 'https://schema.org/VegetarianDiet' : undefined,
          })),
      })),
  }
}

export function getFaqSchema() {
  const allFaqs = faqCategories.flatMap((cat) => cat.faqs)
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}
