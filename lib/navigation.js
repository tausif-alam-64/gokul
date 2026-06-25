// ================================================================
// NAVIGATION — single source of truth for site navigation.
// Navbar.js uses `mainNavLinks` (kept short for the boutique-style
// header). Footer.js uses `footerNavLinks` (same links + FAQ,
// since the footer can hold more without cluttering the page).
// ================================================================

export const mainNavLinks = [
  { label: 'Home',        href: '/' },
  { label: 'Menu',        href: '/menu' },
  { label: 'Bulk Orders', href: '/bulk-orders' },
  { label: 'About',       href: '/about' },
  { label: 'Visit Us',    href: '/visit' },
]

export const footerNavLinks = [
  ...mainNavLinks,
  { label: 'FAQs', href: '/faq' },
]
