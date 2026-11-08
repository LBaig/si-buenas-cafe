// ---------------------------------------------------------------------------
// menuData.js
// The whole menu lives here. Edit names, descriptions and prices; the layout
// updates automatically.
//
// ITEM FIELDS
//   name         Item name shown on the menu.
//   description  Optional. One short line.
//   price        A number (e.g. 6.5) or null. null shows nothing publicly and
//                "Price TBC" while siteConfig.demo.showReviewFlags is true.
//   needsReview  true = details not confirmed by the café. Shows a "Confirm" tag
//                while showReviewFlags is true.
//   featured     true on a Signature Drinks item = also appears in "Our Favorites".
//   imageKey     Matches a key in images.js favorites (featured items only).
//   source       Developer note about where the name came from. Never displayed.
//
// IMPORTANT: no prices have been verified. The Uber Eats listing could not be
// read and shows the store as closed (June 2026), and delivery prices should not
// be treated as in-store prices anyway. Get the real menu from the owner.
// ---------------------------------------------------------------------------

export const menuCategories = [
  {
    id: 'signature',
    name: 'Signature Drinks',
    blurb: 'Iced lattes with a Colombian accent.',
    items: [
      {
        name: 'Panela Iced Latte',
        description: 'Iced latte with panela, finished with panela cold foam.',
        price: null,
        needsReview: false,
        featured: true,
        imageKey: 'panela',
        source: 'The Infatuation review (June 2026): panela latte with panela cold foam, not too sweet.',
      },
      {
        name: 'Arequipe Iced Latte',
        description: 'Iced latte with arequipe, Colombian-style dulce de leche.',
        price: null,
        needsReview: true,
        featured: true,
        imageKey: 'arequipe',
        source: 'Drink name supplied by the project brief; dulce de leche/arequipe drinks mentioned on a listing page. Recipe unconfirmed.',
      },
      {
        name: 'Coconut Iced Latte',
        description: 'Iced latte with coconut.',
        price: null,
        needsReview: true,
        featured: true,
        imageKey: 'coconut',
        source: 'Drink name supplied by the project brief. Recipe unconfirmed.',
      },
      {
        name: 'Strawberry Matcha Latte',
        description: 'Matcha and strawberry in a latte.',
        price: null,
        needsReview: true,
        featured: true,
        imageKey: 'matcha',
        source: 'Drink name supplied by the project brief. Recipe unconfirmed.',
      },
    ],
  },
  {
    id: 'hot-coffee',
    name: 'Hot Coffee',
    blurb: 'Espresso drinks and drip coffee.',
    items: [
      { name: 'Drip Coffee', description: '', price: null, needsReview: true, source: 'The Infatuation: drip coffee available.' },
      { name: 'Cortado', description: '', price: null, needsReview: true, source: 'Atly and Giftly listings mention cortados.' },
      { name: 'Latte', description: '', price: null, needsReview: true, source: 'Giftly listing mentions lattes; reviewer mentions a coconut-milk mocha latte. Milk options unconfirmed.' },
    ],
  },
  {
    id: 'iced-coffee',
    name: 'Iced Coffee',
    blurb: '',
    items: [
      { name: 'Cold Brew', description: '', price: null, needsReview: true, source: 'Apple Maps reviewer mentions the cold brew.' },
    ],
  },
  {
    id: 'matcha-tea',
    name: 'Matcha & Tea',
    blurb: '',
    // Waiting on the owner's menu. Strawberry Matcha Latte is listed under Signature Drinks.
    items: [],
  },
  {
    id: 'smoothies',
    name: 'Smoothies & Refreshers',
    blurb: '',
    items: [
      { name: 'Passion Fruit Smoothie', description: '', price: null, needsReview: true, source: 'Giftly listing suggests a passion fruit smoothie. Yelp category includes smoothies.' },
    ],
  },
  {
    id: 'pastries',
    name: 'Pastries & Baked Goods',
    blurb: 'Colombian and Venezuelan baked goods, plus croissants.',
    items: [
      { name: 'Cachito', description: 'A Venezuelan-style filled bread.', price: null, needsReview: true, source: 'The Infatuation recommends the cachito. Description is a general definition; filling unconfirmed.' },
      { name: 'Pandebono', description: 'Colombian cheese bread.', price: null, needsReview: true, source: 'The Infatuation mentions pandebono.' },
      { name: 'Chocolate Croissant', description: '', price: null, needsReview: true, source: 'Atly and Giftly listings.' },
      { name: 'Pain au Chocolat', description: '', price: null, needsReview: true, source: 'Atly and Giftly listings.' },
    ],
  },
  {
    id: 'savory',
    name: 'Sandwiches & Savory',
    blurb: '',
    items: [
      { name: 'Empanadas', description: 'Flavors to be confirmed.', price: null, needsReview: true, source: 'Yelp category and several listings. A spinach version is mentioned.' },
      { name: 'Breakfast Croissant', description: '', price: null, needsReview: true, source: 'Apple Maps reviewer ordered a breakfast croissant.' },
    ],
  },
];
