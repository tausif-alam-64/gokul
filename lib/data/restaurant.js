// ================================================================
// RESTAURANT — Core business identity, contact info, and the
// homepage's short story content.
// Edit this file to change name, address, phone, hours, etc.
// ================================================================

export const restaurant = {
  name: 'Gokul Sweets',
  nameHindi: 'गोकुल स्वीट्स',
  tagline: 'Where every mithai holds a memory.',
  taglineHindi: 'हर मिठाई एक याद है।',
  established: 2025,
  city: 'Padrauna',
  address: 'Infront of Hotel Shyam Inn, Subhash Chowk, Tulsi Nagar, Padrauna, Uttar Pradesh 274304',
  addressShort: 'Subhash Chowk, Padrauna',
  phone: '09119920160',
  whatsapp: '919119920160', // with country code, digits only
  instagram: null,          // set to 'gokulsweets_padrauna' to enable
  googleMapsUrl: 'https://maps.google.com/?q=Gokul+Sweets+Padrauna+UP',
  // Used for the embedded map iframe on /visit — a plain-text search query works fine
  mapEmbedQuery: 'Gokul Sweets, Subhash Chowk, Padrauna, Uttar Pradesh 274304',
  // Update this once a real domain is live — used by sitemap.xml and JSON-LD schema
  siteUrl: 'https://gokulsweets.in',

  hours: {
    weekdays: '7:45 AM – 10:00 PM',
    weekends: '7:45 AM – 10:30 PM',
    closed: null, // set to 'Monday' if closed on a day
    festivalNote: 'Hours may extend during Diwali, Holi, and other major festivals.',
  },

  // Opening Statement — the philosophical dark section between hero and dishes
  openingStatement: `Some flavours you taste once\nand carry with you forever.\nWe have been making those flavours\nsince 2025.`,

  // Our Story section — SHORT version shown on the homepage.
  // The deeper, longer version (timeline, founder note) lives in lib/data/about.js
  story: {
    headline: 'One Recipe. / Two Decades. One City.',
    paragraph1: `In a small kitchen off Subhash Chowk, Gokul Sweets began with a single obsession — getting the gulab jamun right. Not almost right. Not good enough. The particular softness, the precise sweetness, the way it should dissolve before you think to chew it. That recipe has not changed in over twenty-five years. Everything else grew around it.`,
    pullQuote: `"A good mithai does not need an occasion. It is the occasion."`,
    paragraph2: `Today we make sweets and chaat for the families of Padrauna and Kushinagar — for their teej, their Diwali, their quiet Sunday evenings. We start before sunrise, we finish when the last jalebi is gone. That is the only system we know, and we see no reason to change it.`,
    stats: [
      { number: '25+', label: 'Years in Padrauna' },
      { number: '40+', label: 'Recipes in the Kitchen' },
      { number: '1', label: 'Family, One Kitchen' },
    ],
    image: 'https://media.istockphoto.com/id/506620395/photo/pakistani-mithai.jpg?s=612x612&w=0&k=20&c=aHyUuevtb2AgbDdcXLuxx24HAQW7rQgi6_TtJSZowqk=',
    imageAlt: 'Inside the Gokul Sweets kitchen',
  },

  heroImage: 'https://media.istockphoto.com/id/621855428/photo/colourful-indian-food-on-a-white-background-no-people.jpg?s=612x612&w=0&k=20&c=tqGiSQ4bI6Q38f6_9u_HwF6oPtPP4UHUIe_Zk8crFq4=',
  heroImageAlt: 'A spread of traditional Indian sweets and chaat',
}
