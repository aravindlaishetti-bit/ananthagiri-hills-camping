import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { business } from "@/data/business";
import { organizationSchema } from "@/lib/jsonld";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: "Ananthagiri Hills Camping | Lakeview Camping & Adventure Near Hyderabad",
    template: "%s | Ananthagiri Hills Camping",
  },
  description:
    "Experience lakeside camping, outdoor games, rope activities and delicious meals at Ananthagiri Hills, Vikarabad. Explore camping packages starting at â‚¹2,000 per person and enquire directly on WhatsApp.",
  keywords: [
    "Ananthagiri Hills camping",
    "Ananthagiri Hills camping price",
    "camping near Hyderabad",
    "lakeview camping near Hyderabad",
    "camping in Vikarabad",
    "Ananthagiri Hills adventure",
    "Ananthagiri Hills tent camping",
    "budget camping near Hyderabad",
    "New Year camping near Hyderabad",
    "Ananthagiri Hills camping booking",
  ],
  applicationName: business.shortName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: business.shortName,
    title: "Ananthagiri Hills Camping | Lakeview Camping & Adventure Near Hyderabad",
    description:
      "Lakeside camping, outdoor games, rope activities and delicious meals in Ananthagiri Hills, Vikarabad. Enquire directly on WhatsApp.",
    url: "/",
    images: [
      {
        url: "/images/hero/campsite-hero.webp",
        width: 1375,
        height: 917,
        alt: "Ananthagiri Hills campsite",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ananthagiri Hills Camping | Lakeview Camping & Adventure Near Hyderabad",
    description: "Lakeside camping and outdoor adventure near Hyderabad. Enquire directly on WhatsApp.",
    images: ["/images/hero/campsite-hero.webp"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body>
        <Script id="organization-schema" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(organizationSchema())}
        </Script>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-12 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to main content
        </a>
        <AnnouncementBar />
        <Header />
        <main id="main-content" className="pt-9">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}



