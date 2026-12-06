import Script from "next/script";

// Google Analytics 4 (gtag), loaded site-wide.
// NEXT_PUBLIC_GA_ID overrides the property; "off" disables GA entirely.
// Default is the property already live on the site, so tracking never drops.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-NZQ7ZCT69N";

export default function GoogleAnalytics() {
  if (GA_ID === "off") return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
