import JsonLd from "./JsonLd";
import { siteUrl, business, links, openingHours, holidayHours } from "@/lib/site";

// LocalBusiness structured data (Bakery + IceCreamShop). Verified facts only:
// no ratings, coordinates or price range until they are confirmed.
export const businessId = `${siteUrl}/#business`;

export default function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["Bakery", "IceCreamShop"],
    "@id": businessId,
    name: business.name,
    url: siteUrl,
    image: [`${siteUrl}/images/hero.jpg`, `${siteUrl}/logo.png`],
    logo: `${siteUrl}/logo.png`,
    telephone: business.phoneSchema,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.addressLine1,
      addressLocality: "Huntington Beach",
      addressRegion: "CA",
      postalCode: "92646",
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: openingHours.days,
        opens: openingHours.opens,
        closes: openingHours.closes,
      },
    ],
    // Holiday hours. Closed days use opens/closes 00:00 per Google's guidance.
    specialOpeningHoursSpecification: holidayHours.items.map((h) => ({
      "@type": "OpeningHoursSpecification",
      validFrom: h.date,
      validThrough: h.date,
      opens: h.opens,
      closes: h.closes,
    })),
    hasMenu: `${siteUrl}/menu`,
    servesCuisine: ["Desserts", "Cookies", "Ice Cream"],
    foundingDate: "2025-03",
    sameAs: [links.instagram, links.tiktok],
    potentialAction: {
      "@type": "OrderAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: links.toastOrder,
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
      deliveryMethod: "http://purl.org/goodrelations/v1#DeliveryModePickUp",
    },
  };
  return <JsonLd data={data} />;
}
