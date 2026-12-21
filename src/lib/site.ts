// Single source of truth for all external links + business info.
// Hardcoded exactly as provided in the brand brief.

export const links = {
  toastOrder:
    "https://order.toasttab.com/online/cookie-creamery-20972-magnolia-st",
  toastRewards:
    "https://www.toasttab.com/cookie-creamery-20972-magnolia-st/rewardsSignup",
  uberEats:
    "https://www.ubereats.com/store/crzookie-20972-magnolia-st/jdqZ73NPVLSsFFboox3PyA?diningMode=DELIVERY&sc=SEARCH_SUGGESTION",
  doorDash:
    "https://www.doordash.com/store/crzookie-cookies-&-ice-cream-huntington-beach-34448101/81534369/?event_type=autocomplete&pickup=false",
  laTimes:
    "https://www.latimes.com/socal/daily-pilot/news/story/2025-04-11/success-tastes-sweet-for-huntington-beach-teen-running-dessert-shop",
  instagram: "https://www.instagram.com/crzookie/",
  tiktok: "https://www.tiktok.com/@crzookie",
} as const;

export const siteUrl = "https://www.crzookie.com";

export const business = {
  name: "Crzookie",
  address: "20972 Magnolia St, Huntington Beach, CA 92646",
  addressLine1: "20972 Magnolia St",
  addressLine2: "Huntington Beach, CA 92646",
  phone: "(714) 594-3083",
  phoneHref: "tel:+17145943083",
  // Schema.org / Business Profile format. Public business line only: Matthew's personal number must never appear on the site.
  phoneSchema: "+1-714-594-3083",
  email: "info@crzookie.com",
  city: "Huntington Beach, CA",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=20972+Magnolia+St,+Huntington+Beach,+CA+92646",
  mapsEmbed:
    "https://www.google.com/maps?q=20972+Magnolia+St,+Huntington+Beach,+CA+92646&output=embed",
} as const;

export const hours = [
  { days: "Mon – Thu", time: "12pm – 10pm" },
  { days: "Fri – Sat", time: "12pm – 10pm" },
  { days: "Sun", time: "12pm – 10pm" },
] as const;

// Machine-readable hours for structured data. Keep in sync with `hours` above.
export const openingHours = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "12:00",
  closes: "22:00",
} as const;

// Current cookie flavors (Toast menu, 2026-12-05). Used by the menu and gift box pages.
export const cookieFlavors = [
  "Salted Caramel",
  "Triple Chocolate",
  "S'mores",
  "Reese's Peanut Butter Cup",
  "Cookies & Cream",
  "Snickerdoodle",
  "Cinnamon Apple Pie",
  "Pumpkin Walnut",
] as const;

// Pack prices exactly as listed on the Toast online menu (2026-12-05).
export const packs = {
  six: { name: "6 pack cookies", price: "22.00" },
  twelve: { name: "12 pack cookies", price: "43.00" },
} as const;

// Inquiry forms post here (Formspree). Override with NEXT_PUBLIC_FORMSPREE_ENDPOINT.
export const formspreeEndpoint =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/xbdvznwy";

export const nav = [
  { label: "Menu", href: "/menu" },
  { label: "Gift Boxes", href: "/gift-boxes" },
  { label: "Catering", href: "/catering" },
  { label: "Our Story", href: "/our-story" },
  { label: "Visit", href: "/contact" },
] as const;

// "For business" links shown in the footer.
export const businessNav = [
  { label: "Catering", href: "/catering" },
  { label: "Corporate & Office Gifts", href: "/corporate-gifts" },
  { label: "Cookie Gift Boxes", href: "/gift-boxes" },
  { label: "Wholesale & Recurring Orders", href: "/wholesale" },
  { label: "FAQ", href: "/faq" },
] as const;

type ChangeFreq = "daily" | "weekly" | "monthly" | "yearly";
export const sitemapRoutes: { path: string; changeFrequency: ChangeFreq; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/menu", changeFrequency: "weekly", priority: 0.9 },
  { path: "/gift-boxes", changeFrequency: "monthly", priority: 0.8 },
  { path: "/catering", changeFrequency: "monthly", priority: 0.8 },
  { path: "/corporate-gifts", changeFrequency: "monthly", priority: 0.8 },
  { path: "/wholesale", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.6 },
  { path: "/our-story", changeFrequency: "yearly", priority: 0.5 },
];

// Shared Open Graph image.
export const ogImage = {
  url: "/images/hero.jpg",
  width: 2600,
  height: 1733,
  alt: "Crzookie cookies and ice cream in Huntington Beach",
};

// ---------------------------------------------------------------------------
// Approved PUBLIC starting prices (Matthew, consolidated authorization 2026-12-06).
// Starting prices only. The internal volume ladder and wholesale prices are
// private and must never be added to the site (check:site enforces this).
export const publicPricing = {
  giftBoxes: {
    six: "$22",
    twelve: "$43",
    volumeNote: "Corporate and volume pricing available on inquiry.",
  },
  bulkCookies: [
    { name: "Classic cookies", price: "Starting at $42 per dozen", minimum: "2 dozen minimum" },
    { name: "Mini cookies", price: "Starting at $28 per dozen", minimum: "3 dozen minimum" },
  ],
  scoopBars: [
    { name: "Classic Cookie & Scoop Bar", price: "Starting at $9 per guest", minimum: "30 guest minimum" },
    { name: "Mini Cookie & Scoop Bar", price: "Starting at $6 per guest", minimum: "40 guest minimum" },
  ],
  scoopBarNote: "Staffing is charged separately.",
  // No serving counts until the tub yield test is finished.
  bulkIceCream: { name: "Bulk ice cream", price: "Starting at $150 per tub", note: "Cups and spoons included." },
} as const;

// Catering and bulk order delivery (public tiers up to 15 miles only).
export const cateringDelivery = {
  headline: "Delivery within 15 miles of our Huntington Beach shop; larger distances available on inquiry.",
  tiers: [
    { label: "Pickup at the shop", fee: "Free", minimum: "No minimum" },
    { label: "Up to 5 miles", fee: "$25 delivery", minimum: "$100 order minimum" },
    { label: "5 to 15 miles", fee: "$45 delivery", minimum: "$150 order minimum" },
    { label: "Over 15 miles", fee: "By arrangement", minimum: "Ask us" },
  ],
} as const;

// Christmas 2026 advance-order deadlines (approved 2026-12-06).
export const christmasDeadlines = {
  title: "Christmas Advance-Order Deadlines",
  items: [
    { label: "Standard Christmas orders", date: "Sunday, December 20 (end of day)" },
    { label: "Large orders: 10+ dozen cookies, 25+ gift boxes, or staffed events", date: "Saturday, December 19" },
    { label: "Orders that need extra ice cream tubs", date: "Thursday, December 17" },
  ],
  after: "After the deadlines, in-store inventory is still available while it lasts. Large last-minute orders depend on capacity, so please ask first.",
} as const;

// Holiday hours 2026 (finalized by Matthew 2026-12-06 5:00 PM PT; NYE close updated to 6pm). Remove after Jan 2, 2027.
export const holidayHours = {
  title: "Holiday Hours",
  items: [
    { day: "Christmas Eve, Thu Dec 24", time: "12pm – 6pm", date: "2026-12-24", opens: "12:00", closes: "18:00" },
    { day: "Christmas Day, Fri Dec 25", time: "Closed", date: "2026-12-25", opens: "00:00", closes: "00:00" },
    { day: "New Year's Eve, Thu Dec 31", time: "12pm – 6pm", date: "2026-12-31", opens: "12:00", closes: "18:00" },
    { day: "New Year's Day, Fri Jan 1", time: "12pm – 10pm", date: "2027-01-01", opens: "12:00", closes: "22:00" },
  ],
  note: "All other days we're open our regular hours, 12pm to 10pm.",
} as const;
