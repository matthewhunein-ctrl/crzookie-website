// Guardrail checks run before every PR: node scripts/check-site.mjs
// 1) Matthew's personal number and the retired 714-331-2079 never appear in the site source.
// 2) The schema telephone comes from the single business config.
// 3) Every sitemap route has a page file.
// 4) Private pricing (wholesale prices, the internal volume ladder) never appears.
// 5) No ice cream serving-count claims (yield test not finished) and no "text us" (SMS on 714-594-3083 not verified).
// 6) Order links: Toast pickup URL present; GA4 event names present.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const errors = [];

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = [...walk(join(root, "src")), ...walk(join(root, "public")).filter((p) => /\.(txt|xml|json|html|md)$/.test(p))];
const forbidden = [
  [/352[-. )]*1626/, "personal phone number"],
  [/331[-. )]*2079/, "retired phone number 714-331-2079"],
  [/\$3\.00 (per|\/|a) ?cookie/i, "wholesale price"],
  [/\$2\.75/, "wholesale price"],
  [/\$(40|38|36|26|24) per dozen/i, "internal volume ladder (per dozen)"],
  [/\b(10|25|50|100)[–-](24|49|99)? ?boxes?:? ?\$\d/i, "internal volume ladder (boxes)"],
  [/\d+\+? servings|servings? per tub|serves (up to )?\d/i, "serving-count claim"],
  [/text us/i, "texting option (SMS not verified)"],
  [/15% (off|discount)/i, "partner discount (not public)"],
];
for (const f of files) {
  if (f.endsWith("check-site.mjs")) continue;
  const t = readFileSync(f, "utf8");
  for (const [re, label] of forbidden) if (re.test(t)) errors.push(`${label} found in ${f.replace(root, "")}`);
}

const site = readFileSync(join(root, "src/lib/site.ts"), "utf8");
const jsonld = readFileSync(join(root, "src/components/LocalBusinessJsonLd.tsx"), "utf8");
const analytics = readFileSync(join(root, "src/lib/analytics.ts"), "utf8");
if (!site.includes('phoneSchema: "+1-714-594-3083"')) errors.push("business.phoneSchema must be +1-714-594-3083");
if (!site.includes('phone: "(714) 594-3083"')) errors.push("business.phone must be (714) 594-3083");
if (!site.includes('phoneHref: "tel:+17145943083"')) errors.push("business.phoneHref must be tel:+17145943083");
if (!jsonld.includes("telephone: business.phoneSchema")) errors.push("LocalBusinessJsonLd telephone must use business.phoneSchema");
if (!jsonld.includes("specialOpeningHoursSpecification: holidayHours")) errors.push("LocalBusinessJsonLd must publish holidayHours as specialOpeningHoursSpecification");
if (!site.includes("export const holidayHours")) errors.push("holidayHours missing from src/lib/site.ts");
if (!site.includes("https://order.toasttab.com/online/cookie-creamery-20972-magnolia-st")) errors.push("Toast pickup URL missing");
for (const ev of ["order_pickup_click", "delivery_click_doordash", "delivery_click_ubereats", "catering_inquiry_submit", "wholesale_inquiry_submit", "corporate_inquiry_submit", "partner_inquiry_submit", "phone_click", "directions_click"]) {
  if (!analytics.includes(`"${ev}"`)) errors.push(`GA4 event ${ev} missing from analytics.ts`);
}

const routes = [...site.matchAll(/\{ path: "([^"]+)", changeFrequency/g)].map((m) => m[1]);
if (routes.length === 0) errors.push("No sitemap routes parsed from src/lib/site.ts");
for (const r of routes) {
  const page = r === "/" ? "src/app/page.tsx" : `src/app${r}/page.tsx`;
  if (!existsSync(join(root, page))) errors.push(`Sitemap route ${r} has no ${page}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`check-site OK (${routes.length} sitemap routes, phone config consistent, no private pricing, no personal number, events present)`);
