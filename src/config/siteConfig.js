// ---------------------------------------------------------------------------
// siteConfig.js
// Everything about the business that is NOT the menu lives here:
// name, tagline, address, hours, links, story copy and demo settings.
// Edit this file to update the site. No layout code needs to change.
// ---------------------------------------------------------------------------

const address = {
  street: '815 NE 13th St',
  city: 'Fort Lauderdale',
  state: 'FL',
  zip: '33304',
};

const fullAddress = `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
const mapsQuery = encodeURIComponent(`Si Buenas Café ${fullAddress}`);

export const siteConfig = {
  name: 'Si Buenas Café',
  eyebrow: 'Specialty Colombian Coffee · Fort Lauderdale',
  // Taken from the café's own Facebook page description.
  tagline: 'Fresh coffee, warm bites, and good vibes.',

  // -------------------------------------------------------------------------
  // DEMO SETTINGS
  // While this is an unofficial concept, keep both flags true.
  // When the owner approves the site and the content is confirmed:
  //   - set isUnofficialConcept to false  (hides the top banner)
  //   - set showReviewFlags to false      (hides "Confirm" tags and "Price TBC")
  //   - fill in designerName if you want a credit line in the footer
  // -------------------------------------------------------------------------
  demo: {
    isUnofficialConcept: true,
    showReviewFlags: true,
    bannerText:
      'Independent, unofficial website concept. Not affiliated with or endorsed by Si Buenas Café.',
    designerName: '',
  },

  nav: [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Our Story', href: '#story' },
    { label: 'Visit Us', href: '#visit' },
  ],

  contact: {
    ...address,
    fullAddress,
    // Phone and email appear on the café's public Facebook, Yelp and listing pages.
    phone: '(954) 909-0289',
    phoneHref: 'tel:+19549090289',
    email: 'sibuenascafe@gmail.com',
  },

  social: {
    instagramUrl: 'https://www.instagram.com/sibuenascafe/',
    instagramHandle: '@sibuenascafe',
  },

  maps: {
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
    embedUrl: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
    showEmbed: true,
  },

  // Hours as listed in the café's Instagram bio.
  hours: [
    { days: 'Tuesday – Saturday', time: '8:00 AM – 4:00 PM' },
    { days: 'Sunday & Monday', time: '9:00 AM – 3:00 PM' },
  ],
  // hoursNote:
  //   'Hours come from the café’s Instagram bio. Yelp and Apple Maps list different days, so confirm with the owner before launch.',

  // Shown above the menu while showReviewFlags is true.
  menuReviewNote:
    'Demo menu/mock up menu.',

  story: {
    eyebrow: 'Our Story',
    heading: 'A warm slice of Colombia’s coffee country.',
    paragraphs: [
      'Si Buenas Café is a neighborhood coffee shop on NE 13th Street in Fort Lauderdale, serving specialty Colombian coffee alongside a pastry case of Colombian and Venezuelan baked goods and empanadas.',
      'The space is bright and warm, with rattan details and small tables made for a cortado and a pastry, or a long, quiet morning of work.',
      'The café’s look draws on the Eje Cafetero, Colombia’s coffee-growing region, and the welcome is meant to match.',
    ],
    quote: 'Good vibes served daily.',
    reviewNote:
      '--mock up story--',
  },
};
