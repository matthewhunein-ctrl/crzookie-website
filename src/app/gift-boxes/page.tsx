import Button from "@/components/Button";
import InquiryForm from "@/components/InquiryForm";
import JsonLd from "@/components/JsonLd";
import { businessId } from "@/components/LocalBusinessJsonLd";
import { PageHero, Section, CardGrid, FormSection, RelatedLinks, ChristmasDeadlines } from "@/components/LandingBits";
import { pageMeta } from "@/lib/seo";
import { cookieFlavors, links, packs, siteUrl, publicPricing } from "@/lib/site";

export const metadata = pageMeta({
  title: "Cookie Gift Boxes: 6 Packs & 12 Packs",
  description:
    "Mix-and-match boxes of fresh-baked cookies in Huntington Beach. 6 pack $22, 12 pack $43. Order ahead for pickup, perfect for parties and gifts.",
  path: "/gift-boxes",
});

const occasions = [
  { title: "Host gifts", body: "Better than another bottle of wine. Bring a box to dinner." },
  { title: "Thank-you gifts", body: "Teachers, coaches, neighbors, the friend who helped you move." },
  { title: "Birthdays", body: "A dozen of their favorite flavors, or one of each." },
  { title: "Parties", body: "Set out a 12 pack and watch it disappear." },
  { title: "The office", body: "Bring a box to the morning meeting and be everyone's favorite." },
  { title: "Holidays", body: "An easy last-stop gift on the way to the party." },
];

function product(name: string, size: number, price: string) {
  return {
    "@type": "Product",
    name: `Crzookie ${name}`,
    description: `${size} fresh-baked cookies, mix and match any flavors.`,
    image: `${siteUrl}/images/cookies.jpg`,
    brand: { "@type": "Brand", name: "Crzookie" },
    offers: {
      "@type": "Offer",
      price,
      priceCurrency: "USD",
      url: `${siteUrl}/gift-boxes`,
      seller: { "@id": businessId },
    },
  };
}

export default function GiftBoxesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [product("6 Pack Cookie Box", 6, packs.six.price), product("12 Pack Cookie Box", 12, packs.twelve.price)],
        }}
      />
      <PageHero
        eyebrow="Gift Boxes · Huntington Beach"
        title="Cookie Gift Boxes"
        intro="Headed somewhere? Bring a box of fresh-baked Crzookie cookies. Mix and match any flavors, order ahead online and pick it up at the shop."
      >
        <Button href={links.toastOrder} variant="pink" size="lg" external cta="giftboxes_hero">
          Order a Box for Pickup
        </Button>
      </PageHero>

      <Section eyebrow="Pick Your Size" title="6 Pack or 12 Pack">
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {[
            { n: "6 Pack", size: "Six", price: packs.six.price, body: "Perfect for sharing, or not." },
            { n: "12 Pack", size: "Twelve", price: packs.twelve.price, body: "Made for parties, offices and gifting." },
          ].map((p) => (
            <div key={p.n} className="flex flex-col rounded-[var(--radius-card)] bg-white p-8 text-center shadow-card">
              <h3 className="font-display text-3xl text-ink">{p.n}</h3>
              <p className="mt-2 font-display text-3xl font-semibold text-blue-deep">${p.price.replace(".00", "")}</p>
              <p className="mt-3 font-body text-sm leading-relaxed text-ink-mid">
                {p.size} fresh-baked cookies, mix and match any flavors. {p.body}
              </p>
              <div className="mt-6">
                <Button href={links.toastOrder} variant="primary" external cta="giftboxes_card">
                  Order {p.n}
                </Button>
              </div>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center font-body text-sm text-ink-mid">
          Flavors: {cookieFlavors.join(", ")}.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-center font-body text-sm font-medium text-ink">
          {publicPricing.giftBoxes.volumeNote}
        </p>
      </Section>

      <ChristmasDeadlines />

      <Section eyebrow="Good For" title="Something to Bring" tone="white">
        <CardGrid items={occasions} />
      </Section>

      <FormSection
        id="large-orders"
        title="Ordering a Lot of Boxes?"
        intro="For larger gift orders, office deliveries or a specific date, send us the details and we'll get back to you within 24 hours."
      >
        <InquiryForm formType="gift_boxes" notesPlaceholder="Flavors, date, pickup or delivery, anything else…" />
      </FormSection>

      <RelatedLinks exclude="/gift-boxes" />
    </>
  );
}
