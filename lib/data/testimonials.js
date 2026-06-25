// ================================================================
// TESTIMONIALS — a section on the landing page (not a full page).
//
// IMPORTANT: `testimonials` below is intentionally EMPTY.
// Gokul Sweets' real Google listing currently shows one review.
// Do not fill this array with invented names/quotes — fabricated
// testimonials on a real business's site is a fake-review problem,
// not a placeholder content problem. Add entries here only once you
// have real customer words (copied with permission, or collected
// fresh). The component below is built to look intentional and
// honest either way — empty, with one entry, or with many.
// ================================================================

export const testimonials = [
  // Real example of the shape once you have one:
  // { id: 1, quote: 'What they actually said.', name: 'Customer Name', location: 'Padrauna', occasion: 'Diwali order', rating: 5 },
]

// The real, current Google rating — update these two numbers as they change.
export const googleRating = {
  rating: 5.0,
  reviewCount: 1,
  url: 'https://maps.google.com/?q=Gokul+Sweets+Padrauna+UP',
}

export const testimonialsSection = {
  label: 'What People Say',
  headline: 'Twenty-five years in Padrauna.\nWe are just getting started online.',
  subtext:
    'Most of our reputation has been built one visit at a time, not one review at a time. Help us catch the internet up.',
  googleReviewCta: 'Read & Leave a Review on Google',
}
