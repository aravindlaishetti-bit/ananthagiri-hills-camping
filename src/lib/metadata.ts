import type { Metadata } from "next";
import { business } from "@/data/business";

interface PageMetadataInput {
  title: string;
  description: string;
  path?: string;
}

export function createMetadata({ title, description, path = "/" }: PageMetadataInput): Metadata {
  const url = new URL(path, business.siteUrl).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: business.shortName,
      title,
      description,
      url,
      images: [
        {
          url: new URL("/images/hero/campsite-hero.webp", business.siteUrl).toString(),
          width: 1375,
          height: 917,
          alt: "Ananthagirihills Amazing Camping campsite in Ananthagiri Hills",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [new URL("/images/hero/campsite-hero.webp", business.siteUrl).toString()],
    },
    robots: { index: true, follow: true },
  };
}

