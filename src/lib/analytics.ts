// GA4 conversion events (custom events; inquiry submits are GA4 Key events).
// IMPORTANT: clicks and inquiries are intent signals, NOT completed orders or revenue.
// Toast, DoorDash and Uber Eats checkouts happen off-site; actual orders and revenue
// come from Toast / platform reports, never from these events.
//   order_pickup_click        Toast online ordering (direct pickup)
//   delivery_click_doordash   DoorDash store link
//   delivery_click_ubereats   Uber Eats store link
//   rewards_click             Toast rewards signup
//   phone_click               tel: links (714-594-3083)
//   email_click               mailto: links
//   directions_click          Google Maps directions
//   catering_inquiry_submit   catering form sent (Formspree 2xx)
//   wholesale_inquiry_submit  wholesale form sent
//   corporate_inquiry_submit  corporate gifting or bulk gift box form sent (param form_type)
//   partner_inquiry_submit    recurring business (Business Partner) form sent
//   generate_lead             also sent on every inquiry (GA4 recommended event, param form_type)

export const EVENTS = {
  orderPickup: "order_pickup_click",
  deliveryDoordash: "delivery_click_doordash",
  deliveryUbereats: "delivery_click_ubereats",
  rewards: "rewards_click",
  phone: "phone_click",
  email: "email_click",
  directions: "directions_click",
  lead: "generate_lead",
} as const;

export const INQUIRY_EVENTS = {
  catering: "catering_inquiry_submit",
  wholesale: "wholesale_inquiry_submit",
  corporate_gifting: "corporate_inquiry_submit",
  gift_boxes: "corporate_inquiry_submit",
  partner: "partner_inquiry_submit",
} as const;

type Params = Record<string, string | number>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params: Params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

export function classifyLink(href: string): { name: string; params: Params } | null {
  const h = href.toLowerCase();
  if (h.includes("order.toasttab.com/online")) return { name: EVENTS.orderPickup, params: {} };
  if (h.includes("doordash.com")) return { name: EVENTS.deliveryDoordash, params: { platform: "doordash" } };
  if (h.includes("ubereats.com")) return { name: EVENTS.deliveryUbereats, params: { platform: "ubereats" } };
  if (h.includes("toasttab.com") && h.includes("rewardssignup")) return { name: EVENTS.rewards, params: {} };
  if (h.startsWith("tel:")) return { name: EVENTS.phone, params: {} };
  if (h.startsWith("mailto:")) return { name: EVENTS.email, params: {} };
  if (h.includes("google.com/maps/dir") || h.includes("maps.app.goo.gl")) return { name: EVENTS.directions, params: {} };
  return null;
}
