// Guardrail checks run before every PR: node scripts/check-site.mjs
// 1) Matthew's personal number must never appear in the site source.
// 2) The schema telephone must come from the single business config.
// 3) Every sitemap route has a page file.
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

const personal = /352[-. )]*1626/;
for (const f of [...walk(join(root, "src")), ...walk(join(root, "public")).filter((p) => /\.(txt|xml|json|html|md)$/.test(p))]) {
  if (personal.test(readFileSync(f, "utf8"))) errors.push(`Personal phone number found in ${f}`);
}

const site = readFileSync(join(root, "src/lib/site.ts"), "utf8");
const jsonld = readFileSync(join(root, "src/components/LocalBusinessJsonLd.tsx"), "utf8");
if (!site.includes('phoneSchema: "+1-714-594-3083"')) errors.push("business.phoneSchema must be +1-714-594-3083");
if (!site.includes('phone: "(714) 594-3083"')) errors.push("business.phone must be (714) 594-3083");
if (!jsonld.includes("telephone: business.phoneSchema")) errors.push("LocalBusinessJsonLd telephone must use business.phoneSchema");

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
console.log(`check-site OK (${routes.length} sitemap routes, phone config consistent, no personal number in src/public)`);
