import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/booking/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { Snowfall } from "@/components/ui/Snowfall";
import { business } from "@/data/business";
import { heroImage, heroImageAlt, siteGraphSchema } from "@/lib/jsonld";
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

const defaultTitle = "Ananthagiri Hills Camping | Ananthagirihills Amazing Camping";
const defaultDescription =
  "Enjoy Ananthagiri Hills camping in Vikarabad with lake view stays, outdoor activities, meals and easy WhatsApp booking.";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Ananthagirihills Amazing Camping",
  },
  description: defaultDescription,
  applicationName: business.shortName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: business.shortName,
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    images: [{ url: heroImage, width: 1182, height: 665, alt: heroImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [heroImage],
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
        <JsonLd id="site-schema" data={siteGraphSchema()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-12 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to main content
        </a>
        <AnnouncementBar />
        <Header />
<Script src="https://www.googletagmanager.com/gtag/js?id=AW-18660502641" strategy="afterInteractive" />
<Script id="google-ads-tag" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-18660502641');
  `}
</Script>
        <main id="main-content" className="pt-9">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Snowfall />
      </body>
    </html>
  );
}






