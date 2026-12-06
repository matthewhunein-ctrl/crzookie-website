import Button from "@/components/Button";
import InquiryForm from "@/components/InquiryForm";
import { PageHero, Section, CardGrid, FormSection, RelatedLinks } from "@/components/LandingBits";
import { pageMeta } from "@/lib/seo";
import { business, cookieFlavors } from "@/lib/site";

export const metadata = pageMeta({
  title: "Wholesale Cookies & Recurring Orders",
  description:
    "Fresh-baked 4.5 oz cookies for cafes, coffee shops, restaurants and offices near Huntington Beach, on a regular schedule. Send a wholesale inquiry.",
  path: "/wholesale",
});

const fits = [
  { title: "Cafes and coffee shops", body: "A fresh cookie next to every latte." },
  { title: "Restaurants", body: "An easy dessert your guests already love." },
  { title: "Offices", body: "Recurring cookie orders for the break room or weekly meetings." },
  { title: "Hotels and hospitality", body: "Welcome treats and grab-and-go dessert." },
  { title: "Markets and shops", body: "Fresh cookies for your counter." },
  { title: "Something else?", body: "If you sell or serve food, tell us what you have in mind." },
];

export default function WholesalePage() {
  return (
    <>
      <PageHero
        eyebrow="Wholesale & Recurring Accounts"
        title="Wholesale Cookies for Your Business"
        intro="Crzookie bakes thick, chewy 4.5 oz cookies fresh in Huntington Beach. We're looking for local cafes, coffee shops, restaurants and offices that want great cookies on a regular schedule."
      >
        <Button href="#wholesale-inquiry" variant="primary" size="lg" cta="wholesale_hero">
          Send a Wholesale Inquiry
        </Button>
        <Button href={business.phoneHref} variant="outline" size="lg" cta="wholesale_hero">
          Call {business.phone}
        </Button>
      </PageHero>

      <Section eyebrow="Who It's For" title="A Good Fit For">
        <CardGrid items={fits} />
      </Section>

      <Section eyebrow="The Cookies" title="Our Flavors" tone="white">
        <p className="mx-auto max-w-2xl text-center font-body leading-relaxed text-ink-mid">
          {cookieFlavors.join(", ")}. Tell us which flavors fit your customers and how many you
          think you would go through in a week, and we&apos;ll follow up with pricing and next steps.
        </p>
      </Section>

      <FormSection
        id="wholesale-inquiry"
        title="Wholesale Inquiry"
        intro="Tell us about your business. We'll get back to you within 24 hours."
      >
        <InquiryForm formType="wholesale" notesPlaceholder="Flavors you like, preferred delivery days, anything else…" />
      </FormSection>

      <RelatedLinks exclude="/wholesale" />
    </>
  );
}
