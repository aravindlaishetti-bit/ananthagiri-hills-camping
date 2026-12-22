import type { Metadata } from "next";
import { business } from "@/data/business";
import { absoluteUrl } from "@/lib/jsonld";

interface PageMetadataInput {
  title: string;
  description: string;
  path?: string;
}

export function createMetadata({ title, description, path = "/" }: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);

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
          url: absoluteUrl("/images/hero/campsite-hero.webp"),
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
      images: [absoluteUrl("/images/hero/campsite-hero.webp")],
    },
    robots: { index: true, follow: true },
  };
}
