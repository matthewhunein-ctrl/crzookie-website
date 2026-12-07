import Link from "next/link";
import Button from "@/components/Button";
import InquiryForm from "@/components/InquiryForm";
import JsonLd from "@/components/JsonLd";
import { businessId } from "@/components/LocalBusinessJsonLd";
import { PageHero, Section, CardGrid, FormSection, RelatedLinks, PriceCards, DeliveryTiers, ChristmasDeadlines } from "@/components/LandingBits";
import { pageMeta } from "@/lib/seo";
import { business, cookieFlavors, siteUrl, publicPricing } from "@/lib/site";

export const metadata = pageMeta({
  title: "Cookie & Ice Cream Catering",
  description:
    "Warm cookies and cold scoops for birthdays, school events, weddings and work events. Huntington Beach cookie and ice cream catering. Send an inquiry.",
  path: "/catering",
});

const events = [
  { title: "Birthday parties", body: "A cookie and scoop bar the kids (and the adults) will talk about." },
  { title: "Work events", body: "Team lunches, client meetings, office celebrations and grand openings." },
  { title: "Schools and teams", body: "Banquets, staff appreciation, end of season parties. We also host fundraiser nights at the shop." },
  { title: "Weddings", body: "A dessert table guests actually line up for." },
  { title: "Holiday parties", body: "Office and family holiday gatherings." },
  { title: "Anything else", body: "Tell us what you are planning and we will figure it out together." },
];

const steps = [
  { title: "1. Send the form", body: "Date, guest count, city and what you have in mind." },
  { title: "2. We reply within 24 hours", body: "We confirm availability, options and a final quote for your event." },
  { title: "3. Enjoy", body: "Warm cookies and cold scoops at your event." },
];

export default function CateringPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Crzookie cookie and ice cream catering",
          serviceType: "Dessert catering",
          url: `${siteUrl}/catering`,
          provider: { "@id": businessId },
        }}
      />
      <PageHero
        eyebrow="Catering · Huntington Beach"
        title="Cookie & Ice Cream Catering"
        intro="Whether it's a birthday party, a work event, a school banquet or a wedding, we bring the warm cookies and cold scoops to you. Tell us about your event and we'll get back to you within 24 hours."
      >
        <Button href="#inquiry" variant="primary" size="lg" cta="catering_hero">
          Start a Catering Inquiry
        </Button>
        <Button href={business.phoneHref} variant="outline" size="lg" cta="catering_hero">
          Call {business.phone}
        </Button>
      </PageHero>

      <Section eyebrow="Who We Cater For" title="Made for Any Occasion">
        <CardGrid items={events} />
      </Section>

      <Section eyebrow="What We Bring" title="Cookies, Scoops or Both" tone="white">
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-offwhite p-7 shadow-card">
            <h3 className="font-display text-2xl text-ink">Cookies and ice cream, served</h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-ink-mid">
              Our signature cookie and scoop, served at your event. Guests pick their cookie
              and their ice cream flavor.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-offwhite p-7 shadow-card">
            <h3 className="font-display text-2xl text-ink">Cookie drop-off</h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-ink-mid">
              Fresh-baked cookies ready to set out at your office, party or meeting.
            </p>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center font-body text-sm text-ink-mid">
          Cookie flavors: {cookieFlavors.join(", ")}. Ice cream flavors are on the{" "}
          <Link href="/menu" className="font-medium text-blue-deep hover:text-blue-deeper">menu</Link>.
        </p>
      </Section>

      <Section id="pricing" eyebrow="Starting Prices" title="Catering & Bulk Order Pricing">
        <div className="mx-auto max-w-4xl space-y-10">
          <div>
            <h3 className="mb-4 text-center font-display text-2xl text-ink">Cookie & Scoop Bars</h3>
            <PriceCards items={publicPricing.scoopBars} />
            <p className="mt-3 text-center font-body text-sm text-ink-mid">{publicPricing.scoopBarNote}</p>
          </div>
          <div>
            <h3 className="mb-4 text-center font-display text-2xl text-ink">Bulk Cookies</h3>
            <PriceCards items={publicPricing.bulkCookies} />
          </div>
          <div>
            <h3 className="mb-4 text-center font-display text-2xl text-ink">Bulk Ice Cream</h3>
            <div className="mx-auto max-w-sm">
              <PriceCards items={[publicPricing.bulkIceCream]} />
            </div>
          </div>
          <p className="text-center font-body text-sm text-ink-mid">
            Starting prices. Your final quote depends on your date, menu, quantity and location.
          </p>
        </div>
      </Section>

      <Section id="delivery" eyebrow="Pickup or Delivery" title="Catering Delivery" tone="white">
        <DeliveryTiers />
      </Section>

      <ChristmasDeadlines />

      <Section eyebrow="How It Works" title="Three Easy Steps">
        <CardGrid items={steps} />
      </Section>

      <FormSection
        id="inquiry"
        title="Tell Us About Your Event"
        intro="Fill out the form and we'll get back to you within 24 hours with availability and a quote."
      >
        <InquiryForm formType="catering" notesPlaceholder="Tell us about your event…" />
      </FormSection>

      <RelatedLinks exclude="/catering" />
    </>
  );
}
