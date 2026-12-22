import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { business } from "@/data/business";
import { localBusinessSchema } from "@/lib/jsonld";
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
    default: "Ananthagirihills Amazing Camping | Lakeside Camping in Ananthagiri Hills, Vikarabad",
    template: "%s | Ananthagirihills Amazing Camping",
  },
  description:
    "Lakeside camping near Hyderabad at Ananthagirihills Amazing Camping in Ananthagiri Hills, Vikarabad. Tent stays, outdoor games, rope activities and meals, with New Year Lakeside Camping 2027. Enquire directly on WhatsApp.",
  keywords: [
    "Ananthagirihills Amazing Camping",
    "Ananthagiri Hills camping",
    "camping near Hyderabad",
    "lakeview camping near Hyderabad",
    "camping in Vikarabad",
    "Ananthagiri Hills adventure",
    "tent camping in Ananthagiri Hills",
    "budget camping near Hyderabad",
    "New Year camping near Hyderabad",
  ],
  applicationName: business.shortName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: business.shortName,
    title: "Ananthagirihills Amazing Camping | Lakeside Camping in Ananthagiri Hills, Vikarabad",
    description:
      "Lakeside camping near Hyderabad at Ananthagirihills Amazing Camping in Ananthagiri Hills, Vikarabad. Tent stays, outdoor games, rope activities and meals. Enquire directly on WhatsApp.",
    url: "/",
    images: [
      {
        url: "/images/hero/campsite-hero.webp",
        width: 1375,
        height: 917,
        alt: "Ananthagirihills Amazing Camping campsite in Ananthagiri Hills",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ananthagirihills Amazing Camping | Lakeside Camping & Resort Experiences Near Hyderabad",
    description:
      "Lakeside camping near Hyderabad at Ananthagirihills Amazing Camping, Ananthagiri Hills, Vikarabad. Enquire directly on WhatsApp.",
    images: ["/images/hero/campsite-hero.webp"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "QEveKWZP4kUtB8JCg9LEAMW2QAHkcVAP7zO8uFuH1T8",
  },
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
        <JsonLd id="local-business-schema" data={localBusinessSchema()} />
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




