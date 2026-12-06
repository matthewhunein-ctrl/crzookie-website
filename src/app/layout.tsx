import type { Metadata, Viewport } from "next";
import { Archivo, Archivo_Narrow } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import ClickTracker from "@/components/ClickTracker";
import LocalBusinessJsonLd from "@/components/LocalBusinessJsonLd";
import { siteUrl, ogImage } from "@/lib/site";

// Display: condensed geometric grotesque for big headlines (Obviously Narrow vibe).
const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-archivo-narrow",
  display: "swap",
});

// Body: clean geometric grotesque (Obviously vibe).
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

const gscToken = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Crzookie | Cookie & Ice Cream Shop in Huntington Beach, CA",
    template: "%s | Crzookie Huntington Beach",
  },
  description:
    "Warm cookies baked fresh all day, house ice cream, dirty sodas and milkshakes at 20972 Magnolia St, Huntington Beach. Order pickup online.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    siteName: "Crzookie",
    locale: "en_US",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage.url],
  },
  ...(gscToken ? { verification: { google: gscToken } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6b9fd4",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivoNarrow.variable} ${archivo.variable}`}>
      <body className="antialiased">
        <GoogleAnalytics />
        <ClickTracker />
        <LocalBusinessJsonLd />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
