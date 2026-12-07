import Button from "@/components/Button";
import InquiryForm from "@/components/InquiryForm";
import { PageHero, Section, CardGrid, FormSection, RelatedLinks, PriceCards, ChristmasDeadlines } from "@/components/LandingBits";
import { pageMeta } from "@/lib/seo";
import { business, publicPricing } from "@/lib/site";

export const metadata = pageMeta({
  title: "Corporate & Office Cookie Gifts",
  description:
    "Cookie boxes for client gifts, employee appreciation, office meetings and holiday gifting from Crzookie in Huntington Beach. Request a quote.",
  path: "/corporate-gifts",
});

const uses = [
  { title: "Client appreciation", body: "A box of fresh cookies says thank you better than another branded pen." },
  { title: "Employee appreciation", body: "Celebrate a launch, a milestone or just a long week." },
  { title: "Office meetings", body: "Make the Monday meeting the one people show up early for." },
  { title: "Holiday gifting", body: "Cookie boxes for your clients, team and partners this season." },
  { title: "Sales visits", body: "Bring something good to the front desk when you stop by a client." },
  { title: "Recurring office treats", body: "Want cookies at the office on a regular schedule? Ask us about recurring business orders below." },
];

const steps = [
  { title: "1. Tell us what you need", body: "Occasion, about how many boxes, and the date you need them." },
  { title: "2. Get a quote", body: "We reply within 24 hours with options and pricing for your order." },
  { title: "3. Pick up or get it delivered", body: "We confirm pickup or delivery details with you." },
];

export default function CorporateGiftsPage() {
  return (
    <>
      <PageHero
        eyebrow="For Offices, Teams & Clients"
        title="Corporate & Office Cookie Gifts"
        intro="For office managers, assistants, sales teams and business owners who want something people actually enjoy. Fresh-baked Crzookie cookies, boxed and ready to give."
      >
        <Button href="#quote" variant="primary" size="lg" cta="corporate_hero">
          Request a Quote
        </Button>
        <Button href={business.phoneHref} variant="outline" size="lg" cta="corporate_hero">
          Call {business.phone}
        </Button>
      </PageHero>

      <Section eyebrow="Ways Businesses Use Crzookie" title="Gifts and Treats That Get Eaten">
        <CardGrid items={uses} />
      </Section>

      <Section id="pricing" eyebrow="Starting Prices" title="Cookie Gift Boxes" tone="white">
        <div className="mx-auto max-w-3xl">
          <PriceCards
            items={[
              { name: "6 Pack", price: publicPricing.giftBoxes.six, note: "Six fresh-baked cookies, mix and match flavors." },
              { name: "12 Pack", price: publicPricing.giftBoxes.twelve, note: "Twelve fresh-baked cookies, mix and match flavors." },
            ]}
          />
          <p className="mt-5 text-center font-body text-sm font-medium text-ink">{publicPricing.giftBoxes.volumeNote}</p>
        </div>
      </Section>

      <ChristmasDeadlines />

      <Section eyebrow="How It Works" title="Simple for Busy People" tone="offwhite">
        <CardGrid items={steps} />
      </Section>

      <FormSection
        id="quote"
        title="Request a Corporate Quote"
        intro="Tell us the occasion, about how many boxes and when you need them. We'll get back to you within 24 hours."
      >
        <InquiryForm formType="corporate_gifting" notesPlaceholder="Recipients, flavors, delivery address, anything else…" submitLabel="Request a Quote" />
      </FormSection>

      <FormSection
        id="recurring"
        title="Recurring Business Orders"
        intro="Want cookies for your office, clients or front desk every week or month? Tell us about your business and we'll set up a schedule that works."
      >
        <InquiryForm formType="partner" notesPlaceholder="How often, about how many, delivery or pickup, anything else…" submitLabel="Ask About Recurring Orders" />
      </FormSection>

      <RelatedLinks exclude="/corporate-gifts" />
    </>
  );
}
