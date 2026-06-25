// ================================================================
// FAQs — real questions a local mithai shop customer actually asks,
// answered once here. Also drives FAQPage schema on /faq.
// ================================================================

export const faqHero = {
  headline: 'Questions We\nGet Every Day.',
  subtext: 'If the answer is not here, one WhatsApp message will get it.',
}

export const faqCategories = [
  {
    id: 'ordering',
    label: 'Ordering & Delivery',
    faqs: [
      {
        q: 'Can I pre-order sweets for a festival or wedding?',
        a: 'Yes, and we strongly recommend it. During Diwali, Holi, and wedding season, walk-in availability of bulk orders cannot be guaranteed. Message us on WhatsApp with your date and quantity and we will confirm within a few hours.',
      },
      {
        q: 'Is there a minimum order quantity for bulk orders?',
        a: 'No hard minimum for regular festival boxes. For corporate or wedding orders, we generally start conversations at 20 boxes or 5kg.',
      },
      {
        q: 'Do you deliver?',
        a: 'Delivery is available for larger orders within Padrauna and nearby areas on request. For small quantities, collection from the shop is the standard.',
      },
      {
        q: 'How much notice do you need for a large order?',
        a: 'For orders under 5kg — 48 hours is usually enough. For weddings and large festival batches, 7 days is ideal. During peak Diwali season, earlier is always better.',
      },
      {
        q: 'Can I customise what goes into a gift box?',
        a: 'Yes. All bulk orders are customised. Tell us which items you want and the approximate weight, and we will put together a box accordingly.',
      },
    ],
  },
  {
    id: 'quality',
    label: 'Quality & Ingredients',
    faqs: [
      {
        q: 'Are all your sweets vegetarian?',
        a: 'Yes — 100% vegetarian. Always has been. No eggs, no gelatine, no non-vegetarian ingredients in any item.',
      },
      {
        q: 'Do you use pure ghee or vanaspati?',
        a: 'Pure desi ghee in everything. We do not use vanaspati or vegetable shortening. It costs more. We have never reconsidered it.',
      },
      {
        q: 'How fresh is the mithai in your display case?',
        a: 'Everything was made the same morning. We do not carry over stock from the previous day.',
      },
      {
        q: 'Do your sweets contain nuts?',
        a: 'Several items contain cashews, almonds, or pistachios. Our kitchen handles nuts daily, so cross-contamination is possible. Please tell us about any nut allergies when ordering.',
      },
      {
        q: 'Do you make sugar-free sweets?',
        a: 'Not as a standard item, but we can prepare certain items with reduced sugar for diabetic family members if you give us enough notice. Ask on WhatsApp.',
      },
    ],
  },
  {
    id: 'storage',
    label: 'Storage & Shelf Life',
    faqs: [
      {
        q: 'How long do the sweets stay fresh?',
        a: 'Gulab Jamun and chaat items are best eaten the same day. Dry sweets like Kaju Katli, Besan Ladoo, and Barfi keep well for 4–5 days at room temperature, or up to 10 days refrigerated.',
      },
      {
        q: 'Should I refrigerate the sweets?',
        a: 'In summer or humid conditions, refrigerating dry sweets extends their life significantly. Bring to room temperature 15–20 minutes before serving.',
      },
      {
        q: 'Can I freeze sweets for later?',
        a: 'Dry sweets like Kaju Katli and Besan Ladoo freeze well for up to 4 weeks. Defrost in the refrigerator overnight. We do not recommend freezing gulab jamun or chaat items.',
      },
    ],
  },
  {
    id: 'visit',
    label: 'Visiting the Shop',
    faqs: [
      {
        q: 'Where exactly are you located?',
        a: 'Subhash Chowk, Tulsi Nagar, Padrauna — directly in front of Hotel Shyam Inn. The Visit page has a map.',
      },
      {
        q: 'What are your opening hours?',
        a: 'Mon–Fri: 7:45 AM – 10:00 PM. Sat–Sun: 7:45 AM – 10:30 PM. Hours may extend during major festivals.',
      },
      {
        q: 'Is parking available near the shop?',
        a: 'Street parking is generally available on Subhash Chowk. During busy festival periods, early morning visits are the easiest.',
      },
      {
        q: 'Do you accept UPI and cards?',
        a: 'Yes, we accept UPI payments (Google Pay, PhonePe, Paytm) and cash. Card machines are not available at the counter.',
      },
    ],
  },
]
