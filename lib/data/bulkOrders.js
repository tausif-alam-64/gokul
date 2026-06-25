// ================================================================
// BULK & FESTIVAL ORDERS — data for the /bulk-orders page.
// This page exists because festival gifting, weddings, and
// corporate orders are a major (and currently uncaptured) revenue
// stream for mithai shops — see the README for the reasoning.
// ================================================================

export const bulkOrdersHero = {
  label: 'Celebrations',
  headline: 'For Festivals.\nFor Weddings.\nFor Saying Thank You.',
  subtext:
    'When the order is bigger than a single plate, it deserves a conversation — not a checkout form. Tell us the occasion, and we will build the box.',
}

// One tile per occasion — shown as full-bleed image tiles, not boxy cards
export const occasions = [
  {
    id: 'wedding',
    name: 'Weddings',
    nameHindi: 'शादी',
    description:
      'From the engagement tray to the final farewell box — sweets that mark every ceremony, in the quantity a wedding actually needs.',
    leadTime: 'At least 7 days notice',
    image: 'https://media.istockphoto.com/id/502958269/photo/chum-chum.jpg?s=612x612&w=0&k=20&c=TSOOqeapaisQgMCMF9KdzxK3_XlPeF9juAjdzKdlHHw=',
    imageAlt: 'Assorted Indian wedding sweets arranged on trays',
    whatsappMessage: "Hi, I'd like to enquire about bulk sweets for a wedding. Could you share details on packages and pricing?",
  },
  {
    id: 'festival',
    name: 'Festivals & Diwali',
    nameHindi: 'त्योहार',
    description:
      'Diwali, Holi, Raksha Bandhan, Teej — the boxes that go out to family, friends, and neighbours every year. Pre-order early; festival season moves fast.',
    leadTime: 'At least 5 days notice during festival season',
    image: 'https://media.istockphoto.com/id/1054228718/photo/indian-sweets-in-a-plate-includes-gulab-jamun-rasgulla-kaju-katli-morichoor-bundi-laddu.jpg?s=612x612&w=0&k=20&c=hYWCXLaldKvhxdBa83M0RnUij7BCmhf-ywWdvyIXR40=',
    imageAlt: 'Festive Diwali sweets and diyas',
    whatsappMessage: "Hi, I'd like to enquire about festival gift boxes (Diwali/Holi/Raksha Bandhan). Could you share details on packages and pricing?",
  },
  {
    id: 'corporate',
    name: 'Corporate Gifting',
    nameHindi: 'कॉर्पोरेट गिफ्टिंग',
    description:
      'For the office, for clients, for the team that worked through the festival rush. Branded boxes available on request for larger orders.',
    leadTime: 'At least 4 days notice',
    image: 'https://media.istockphoto.com/id/1287064471/photo/indian-sweet-soan-papdi.jpg?s=612x612&w=0&k=20&c=6Xf4BBU-B6UZnQnwNC5ZpRp0QY5-hsBB4VgDqhmWhYE=',
    imageAlt: 'A neatly arranged corporate gifting sweet box',
    whatsappMessage: "Hi, I'd like to enquire about corporate gifting boxes for my office/clients. Could you share details on packages and pricing?",
  },
  {
    id: 'puja',
    name: 'Puja & Religious Functions',
    nameHindi: 'पूजा',
    description:
      'Prasad and offerings for griha pravesh, satyanarayan puja, and other functions — made the same morning, never the day before.',
    leadTime: 'At least 2 days notice',
    image: 'https://media.istockphoto.com/id/1446407814/photo/sweet-gulab-jamun-served-in-black-ceramic-bowl-famous-indian-dessert-sweets-isolated-over.jpg?s=612x612&w=0&k=20&c=ecsJz7SNGVCx6qRt8g1PWaHko8zFxO7aEJzhZzkqP2w=',
    imageAlt: 'Sweets prepared for a religious puja function',
    whatsappMessage: "Hi, I'd like to enquire about sweets for a puja/religious function. Could you share details on packages and pricing?",
  },
]

// Editorial gift package showcase — NOT e-commerce cards, no fixed checkout price.
// Price ranges only, since bulk orders are customized by quantity and season.
export const giftPackages = [
  {
    id: 1,
    name: 'The Classic Box',
    contents: 'Gulab Jamun · Kaju Katli · Besan Ladoo · Coconut Barfi',
    servesApprox: 'Serves 8–10',
    priceRange: '₹400 – ₹600',
    description:
      'Our four most-loved mithai, boxed together. The safe choice that never feels like one — this is what most families already buy without thinking twice.',
    image: 'https://media.istockphoto.com/id/1383475302/photo/indian-shahi-mithai-gujia-or-gujiya-spicy-crispy-snacks-namkeen-also-called-nimki-mathri.jpg?s=612x612&w=0&k=20&c=o-I_FrktjzKNC1GrpFPUQx0xY0WjRcg-hnIuYwt9GAo=',
    imageAlt: 'Classic assorted mithai gift box',
  },
  {
    id: 2,
    name: 'The Premium Hamper',
    contents: 'Kaju Katli · Dry Fruit Barfi · Saffron Peda · Premium Packaging',
    servesApprox: 'Serves 12–15',
    priceRange: '₹900 – ₹1,400',
    description:
      'For the gift that needs to say more — richer ingredients, dry fruits worked into the barfi, and packaging built to be opened slowly, not torn into.',
    image: 'https://media.istockphoto.com/id/521872959/photo/bengali-chum-chum-2.jpg?s=612x612&w=0&k=20&c=heOQI8jwPFBqidduqqqjZU4F4QEOYLqSNUZWZ8-EU4U=',
    imageAlt: 'Premium dry fruit mithai hamper',
  },
  {
    id: 3,
    name: 'The Corporate Box',
    contents: 'Curated selection · Custom branding available · Bulk pricing',
    servesApprox: 'Minimum 20 boxes',
    priceRange: 'Quoted per order',
    description:
      'Consistent quality across every box, the way a company gift should be. Tell us your headcount and budget — we will build a box that fits both.',
    image: 'https://media.istockphoto.com/id/2247062140/photo/authentic-indian-sweets-close-up.jpg?s=612x612&w=0&k=20&c=vrVaiAzffExoqWwfyN_gnOTOfTBd6CJb6tg6XZCKQjQ=',
    imageAlt: 'Corporate gifting sweet boxes lined up',
  },
]

export const howItWorks = [
  {
    step: '01',
    title: 'Tell us the occasion',
    description: 'Message us on WhatsApp with the occasion, rough headcount, and date. No forms, no waiting on hold.',
  },
  {
    step: '02',
    title: 'We suggest a box',
    description: 'We will recommend a package based on your budget and the occasion — and adjust it until it feels right.',
  },
  {
    step: '03',
    title: 'Confirm, collect or deliver',
    description: 'Pay a small advance to lock the order in. Collect from the shop, or ask about delivery for larger orders.',
  },
]

export const bulkOrdersInfo = {
  minimumOrder: 'No strict minimum for festival boxes; corporate orders start at 20 boxes.',
  generalLeadTime: 'For anything under 5kg, 48 hours is usually enough. For weddings and large festival batches, more notice means better quality.',
  customNote: 'Have a specific budget or dietary requirement? Tell us on WhatsApp — most boxes can be adjusted.',
}
