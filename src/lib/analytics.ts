// GA4 event helpers. Every call is a no-op until gtag has loaded.
// Event names (GA4 custom events, mark the lead/order ones as Key events in GA4):
//   order_pickup_click  Toast online ordering (pickup)
//   delivery_click      DoorDash / Uber Eats (param: platform)
//   rewards_click       Toast rewards signup
//   phone_click         tel: links
//   email_click         mailto: links
//   directions_click    Google Maps directions
//   generate_lead       inquiry form submitted (param: form_type)

export const EVENTS = {
  orderPickup: "order_pickup_click",
  delivery: "delivery_click",
  rewards: "rewards_click",
  phone: "phone_click",
  email: "email_click",
  directions: "directions_click",
  lead: "generate_lead",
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
  if (h.includes("doordash.com")) return { name: EVENTS.delivery, params: { platform: "doordash" } };
  if (h.includes("ubereats.com")) return { name: EVENTS.delivery, params: { platform: "ubereats" } };
  if (h.includes("toasttab.com") && h.includes("rewardssignup")) return { name: EVENTS.rewards, params: {} };
  if (h.startsWith("tel:")) return { name: EVENTS.phone, params: {} };
  if (h.startsWith("mailto:")) return { name: EVENTS.email, params: {} };
  if (h.includes("google.com/maps/dir") || h.includes("maps.app.goo.gl")) return { name: EVENTS.directions, params: {} };
  return null;
}
