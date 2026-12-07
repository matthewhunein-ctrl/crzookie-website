import Button from "@/components/Button";
import SectionEyebrow from "@/components/SectionEyebrow";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { links } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { MoreFromCrzookie } from "@/components/LandingBits";

export const metadata = pageMeta({
  title: "Menu: Cookies, Ice Cream & Dirty Sodas",
  description:
    "Crzookie menu and prices: 8 fresh-baked cookie flavors, 6 and 12 packs, 15 ice cream flavors, dirty sodas and milkshakes in Huntington Beach.",
  path: "/menu",
});

type Item = {
  name: string;
  tags?: { label: string; tone: "diet" | "pct" }[];
  price?: string;
  description?: string;
  outOfStock?: boolean;
};

const cookieFlavors: Item[] = [
  { name: "Salted Caramel" },
  { name: "Triple Chocolate" },
  { name: "S'mores" },
  { name: "Reese's Peanut Butter Cup" },
  { name: "Cookies & Cream" },
  { name: "Snickerdoodle" },
  { name: "Cinnamon Apple Pie" },
  { name: "Pumpkin Walnut" },
];

const miniFlavors: Item[] = [
  { name: "Mini Triple Chocolate" },
  { name: "Mini Peanut Butter" },
  { name: "Mini Snickerdoodle" },
  { name: "Mini White Chocolate Macadamia" },
  { name: "Mini Oatmeal Raisin" },
  { name: "Mini Chocolate Chip" },
];

const cookieItems: Item[] = [
  { name: "Single Cookie", price: "$5.00", description: "Freshly baked, warmed cookie!" },
  {
    name: "6 pack cookies",
    price: "$22.00",
    description:
      "Six fresh-baked cookies, mix and match any flavors. Perfect for sharing, or not.",
  },
  {
    name: "12 pack cookies",
    price: "$43.00",
    description:
      "A dozen fresh-baked cookies, mix and match any flavors. Made for parties, offices and gifting.",
  },
  {
    name: "Cookie & Scoop",
    price: "$9.00",
    description:
      "Your choice of freshly baked, warmed cookie topped with your choice of creamy ice cream!",
  },
  { name: "Mini Cookie", price: "$3.25" },
  { name: "Mini Cookie + Scoop", price: "$6.00" },
  { name: "Cookie + 2 Scoops", price: "$11.00" },
  { name: "2 cookies for $8", price: "$8.00" },
  { name: "Cookie Scoop Specialty", price: "$10.50" },
];

const vegan = [{ label: "Vegan", tone: "diet" as const }];

const iceCream: Item[] = [
  { name: "Birthday Cake" },
  { name: "Chocolate" },
  { name: "Cookie Monster" },
  { name: "Kitty Kitty Bang Bang" },
  { name: "Mint Chip" },
  { name: "Mint Chip Oat (Vegan)", tags: vegan },
  { name: "Munchie Madness" },
  { name: "Strawberry" },
  { name: "Vanilla Bean" },
  { name: "Vanilla Chip Oat (Vegan)", tags: vegan },
  { name: "Sea Salt Caramel Truffle" },
  { name: "Chocolate PB Cup Swirl" },
  { name: "Cookies N Creme" },
  { name: "S'mores" },
  { name: "Churro" },
];

const iceCreamItems: Item[] = [
  { name: "1 Scoop", price: "$5.00" },
  { name: "Double Scoop", price: "$7.00" },
  { name: "Single Scoop Specialty", price: "$6.00" },
  { name: "Double Scoop-Specialty", price: "$8.00" },
  { name: "Dubai Ice Cream Single Scoop", price: "$6.00", outOfStock: true },
  { name: "Dubai Ice Cream Double Scoop", price: "$8.00", outOfStock: true },
  { name: "1 Pint", price: "$10.00" },
  { name: "Specialty Pint", price: "$11.00" },
  { name: "Sandwich", price: "$11.00" },
];

const sodaItems: Item[] = [
  {
    name: "Dirty Soda",
    price: "$5.00",
    description:
      "Refreshing blend of your favorite soda mixed with flavored syrup and a splash of cream!",
  },
  { name: "Dirty Soda w/ Red Bull", price: "$7.00" },
  {
    name: "Floats",
    price: "$5.00",
    description:
      "Refreshing blend of your favorite soda topped with a scoop of your choice of ice cream!",
  },
  { name: "Soda", price: "$3.50" },
  { name: "Milk", price: "$4.00" },
  { name: "Water Bottle", price: "$1.00" },
];

function Tag({ label, tone }: { label: string; tone: "diet" | "pct" }) {
  const tones = {
    diet: "bg-pink/20 text-pink-dark",
    pct: "bg-blue/10 text-blue",
  };
  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 font-body text-[10px] font-semibold uppercase tracking-wide ${tones[tone]}`}
    >
      {label}
    </span>
  );
}

function FlavorGrid({ items }: { items: Item[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.name}
          className="flex items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 shadow-card"
        >
          <span className="font-display text-lg font-semibold leading-tight text-ink">
            {item.name}
          </span>
          {item.tags && (
            <span className="flex gap-1.5">
              {item.tags.map((t) => (
                <Tag key={t.label} label={t.label} tone={t.tone} />
              ))}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function PricedList({ items }: { items: Item[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.name}
          className={`rounded-2xl bg-white p-5 shadow-card ${item.outOfStock ? "opacity-70" : ""}`}
        >
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-xl font-semibold text-ink">
              {item.name}
            </h3>
            <span className="shrink-0 font-display text-lg font-semibold text-blue">
              {item.price}
            </span>
          </div>
          {item.outOfStock && (
            <p className="mt-1 font-body text-xs font-semibold uppercase tracking-wide text-pink-dark">
              Currently out of stock
            </p>
          )}
          {item.description && (
            <p className="mt-1 font-body text-sm text-ink-mid">
              {item.description}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white px-6 pb-14 pt-36 text-center">
        {/* Visible on first paint (no fade-in) for a fast LCP. */}
        <div className="mx-auto max-w-3xl">
          <SectionEyebrow>The Menu</SectionEyebrow>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4rem)] text-ink">
            What We&apos;re Serving
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-body leading-relaxed text-ink-mid">
            Cookies baked fresh all day, handcrafted ice cream, and our
            signature dirty sodas, all made in-house daily. Order for pickup or
            delivery below, or come see us in Huntington Beach.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row" data-cta="menu_top">
            <Button href={links.toastOrder} variant="primary" size="lg" external>
              Order Pickup
            </Button>
            <Button href={links.uberEats} variant="outline" size="lg" external>
              Order on Uber Eats
            </Button>
            <Button href={links.doorDash} variant="outline" size="lg" external>
              Order on DoorDash
            </Button>
          </div>
        </div>
      </section>

      {/* Cookies */}
      <section className="bg-offwhite py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="mb-10 text-center">
            <SectionEyebrow>Baked Fresh All Day</SectionEyebrow>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,2.75rem)] text-ink">
              Cookies
            </h2>
            <p className="mx-auto mt-3 max-w-xl font-body text-sm text-ink-mid">
              Thick, chewy, and baked fresh. Best eaten warm.
            </p>
            <p className="mx-auto mt-2 max-w-xl font-body text-sm">
              <Link href="/gift-boxes" className="font-medium text-blue-deep hover:text-blue-deeper">
                Bringing cookies to a party or giving a gift? See our 6 and 12 packs →
              </Link>
            </p>
          </Reveal>
          <Reveal>
            <PricedList items={cookieItems} />
          </Reveal>
          <Reveal className="mt-12">
            <h3 className="mb-4 text-center font-display text-2xl font-semibold text-ink">
              Cookie Flavors
            </h3>
            <FlavorGrid items={cookieFlavors} />
          </Reveal>
          <Reveal className="mt-12">
            <h3 className="mb-4 text-center font-display text-2xl font-semibold text-ink">
              Mini Cookie Flavors
            </h3>
            <FlavorGrid items={miniFlavors} />
          </Reveal>
        </div>
      </section>

      {/* Ice Cream */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="mb-10 text-center">
            <SectionEyebrow>Handcrafted Scoops</SectionEyebrow>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,2.75rem)] text-ink">
              Ice Cream
            </h2>
            <p className="mx-auto mt-3 max-w-xl font-body text-sm text-ink-mid">
              House-made flavors, classic scoops, and creative combinations,
              including vegan oat options.
            </p>
          </Reveal>
          <Reveal>
            <PricedList items={iceCreamItems} />
            <p className="mt-6 text-center font-body text-sm text-ink-mid">
              Add a cone ($1.00) or toppings ($0.50) to any scoop.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <h3 className="mb-4 text-center font-display text-2xl font-semibold text-ink">
              Ice Cream Flavors
            </h3>
            <FlavorGrid items={iceCream} />
          </Reveal>
        </div>
      </section>

      {/* Soda & Floats */}
      <section className="bg-offwhite py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="mb-10 text-center">
            <SectionEyebrow>The HB Way to Cool Down</SectionEyebrow>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,2.75rem)] text-ink">
              Soda &amp; Floats
            </h2>
            <p className="mx-auto mt-3 max-w-xl font-body text-sm text-ink-mid">
              Dirty sodas, floats, and more cold drinks.
            </p>
          </Reveal>
          <Reveal>
            <PricedList items={sodaItems} />
          </Reveal>
        </div>
      </section>

      {/* Milkshakes */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <SectionEyebrow>Hand-Spun</SectionEyebrow>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,2.75rem)] text-ink">
              Milkshakes
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-body leading-relaxed text-ink-mid">
              Thick, hand-spun shakes made with any of our 15 ice cream flavors.
            </p>
            <p className="mt-4 font-display text-2xl font-semibold text-blue">
              $8.00
            </p>
          </Reveal>
        </div>
      </section>

      {/* Bottom order CTA */}
      <section className="bg-blue py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-6">
          <Reveal>
            <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)]">
              Ready to order?
            </h2>
            <p className="mt-3 font-body text-white/90">
              Get it delivered, or swing by the shop in Huntington Beach.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row" data-cta="menu_bottom">
              <Button href={links.toastOrder} variant="pink" size="lg" external>
                Order Pickup
              </Button>
              <Button href={links.uberEats} variant="white" size="lg" external>
                Order on Uber Eats
              </Button>
              <Button href={links.doorDash} variant="secondary" size="lg" external>
                Order on DoorDash
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
      <div className="bg-white">
        <MoreFromCrzookie exclude="/menu" />
      </div>
    </>
  );
}
