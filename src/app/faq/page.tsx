import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { PageHero, RelatedLinks } from "@/components/LandingBits";
import { pageMeta } from "@/lib/seo";
import { business, cookieFlavors, packs, christmasDeadlines, cateringDelivery, publicPricing, holidayHours } from "@/lib/site";

export const metadata = pageMeta({
  title: "FAQ: Hours, Ordering, Flavors & Catering",
  description:
    "Answers about Crzookie in Huntington Beach: hours, location, online pickup ordering, delivery, cookie and ice cream flavors, gift boxes and catering.",
  path: "/faq",
});

// Plain-text answers (used for both the page and FAQPage structured data).
const faqs: { q: string; a: string; link?: { href: string; label: string } }[] = [
  {
    q: "What are your hours?",
    a: "We're open every day from 12pm to 10pm.",
  },
  {
    q: "What are your holiday hours?",
    a: holidayHours.items.map((h) => `${h.day}: ${h.time}.`).join(" ") + " " + holidayHours.note,
    link: { href: "/contact#holiday-hours", label: "Hours, map and directions" },
  },
  {
    q: "Where is Crzookie?",
    a: `We're at ${business.address}.`,
    link: { href: "/contact", label: "Hours, map and directions" },
  },
  {
    q: "Can I order ahead for pickup?",
    a: "Yes. Tap Order Pickup to order ahead on our own Toast ordering page and pick it up at the shop. It's the fastest way to skip the line.",
    link: { href: "/menu", label: "See the menu and order" },
  },
  {
    q: "Do you deliver?",
    a: "For everyday orders, yes, through DoorDash and Uber Eats. For catering and bulk orders we deliver ourselves: " + cateringDelivery.headline,
  },
  {
    q: "What cookie flavors do you have?",
    a: `Our cookie flavors are ${cookieFlavors.join(", ")}. We also have mini cookies.`,
  },
  {
    q: "Do you have dairy-free ice cream?",
    a: "Yes. Mint Chip Oat and Vanilla Chip Oat are oat-milk based and vegan.",
  },
  {
    q: "Can I buy cookies by the box?",
    a: `Yes. A 6 pack is $${packs.six.price.replace(".00", "")} and a 12 pack is $${packs.twelve.price.replace(".00", "")}, mix and match any flavors. ${publicPricing.giftBoxes.volumeNote}`,
    link: { href: "/gift-boxes", label: "Cookie gift boxes" },
  },
  {
    q: "Do you cater events?",
    a: "Yes. Cookie & Scoop Bars start at $9 per guest (30 guest minimum), Mini Cookie & Scoop Bars at $6 per guest (40 guest minimum), bulk cookies at $42 per dozen (2 dozen minimum), mini cookies at $28 per dozen (3 dozen minimum) and bulk ice cream at $150 per tub with cups and spoons included. Staffing is charged separately. Send a catering inquiry and we'll reply within 24 hours with a quote.",
    link: { href: "/catering", label: "Catering inquiry" },
  },
  {
    q: "What are the Christmas order deadlines?",
    a: christmasDeadlines.items.map((d) => `${d.label}: order by ${d.date}.`).join(" ") + " " + christmasDeadlines.after,
    link: { href: "/gift-boxes#christmas", label: "Christmas gift boxes" },
  },
  {
    q: "Do you do corporate gifts?",
    a: "Yes. We make cookie boxes for client gifts, employee appreciation, office meetings and holiday gifting.",
    link: { href: "/corporate-gifts", label: "Corporate and office gifts" },
  },
  {
    q: "Do you sell cookies wholesale?",
    a: "Yes. We work with cafes, coffee shops, restaurants and offices that want cookies on a regular schedule.",
    link: { href: "/wholesale", label: "Wholesale inquiry" },
  },
  {
    q: "Do you have a rewards program?",
    a: "Yes. Join Crzookie Rewards through Toast when you order online or at the counter and earn rewards on your purchases.",
  },
  {
    q: "Do you host fundraisers?",
    a: "Yes, we host fundraiser nights for schools, teams and local groups. Contact us for details.",
    link: { href: "/contact", label: "Contact us" },
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <PageHero
        eyebrow="Questions"
        title="Frequently Asked Questions"
        intro="Everything you need to know before you visit, order or plan an event."
      />
      <section className="bg-offwhite py-16">
        <div className="mx-auto max-w-3xl space-y-4 px-6">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-[var(--radius-card)] bg-white p-6 shadow-card">
              <h2 className="font-display text-xl text-ink">{f.q}</h2>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink-mid">{f.a}</p>
              {f.link && (
                <Link href={f.link.href} className="mt-3 inline-block font-body text-sm font-medium text-blue-deep hover:text-blue-deeper">
                  {f.link.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>
      <RelatedLinks exclude="/faq" />
    </>
  );
}
