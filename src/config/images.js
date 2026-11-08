// ---------------------------------------------------------------------------
// images.js
// Every photo on the site is listed here.
//
// To use a real photo: drop the file into /public/images/ and make sure the
// filename below matches. If a file is missing, the site shows a plain colour
// placeholder instead of a broken image.
//
// Only use photos the café owner has approved (or that you took yourself).
// Do not copy photos from Instagram, Google, Yelp or Uber Eats without permission.
// Tip: export photos as JPG or WebP, about 2000px wide, under 400 KB each.
// ---------------------------------------------------------------------------

export const images = {
  hero: {
    src: '/images/hero.jpg',
    alt: 'Iced latte and pastries on a table inside Si Buenas Café',
    tone: 'espresso',
  },
  story: {
    src: '/images/story.jpg',
    alt: 'The bright, rattan-accented interior of Si Buenas Café',
    tone: 'terracotta',
  },
  // favorites: {
  //   panela: { src: '/images/panela-iced-latte.jpg', alt: 'Panela iced latte with cold foam', tone: 'terracotta' },
  //   arequipe: { src: '/images/arequipe-iced-latte.jpg', alt: 'Arequipe iced latte', tone: 'sand' },
  //   coconut: { src: '/images/coconut-iced-latte.jpg', alt: 'Coconut iced latte', tone: 'olive' },
  //   matcha: { src: '/images/strawberry-matcha-latte.jpg', alt: 'Strawberry matcha latte', tone: 'clay' },
  // },

  
favorites: {
  panela: {
    src: '/images/panela-latte.png',
    alt: 'Panela iced latte with cold foam',
    tone: 'terracotta'
  },
  arequipe: {
    src: '/images/arequipe-latte.png',
    alt: 'Arequipe iced latte',
    tone: 'sand'
  },
  coconut: {
    src: '/images/coconut-latte.png',
    alt: 'Coconut iced latte',
    tone: 'olive'
  },
  matcha: {
    src: '/images/strawberry-latte.png',
    alt: 'Strawberry matcha latte',
    tone: 'clay'
  },
},

};
