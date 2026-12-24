import type { Metadata } from "next";
import { business } from "@/data/business";
import {
  absoluteUrl,
  heroImage,
  heroImageAlt,
  heroImageHeight,
  heroImageWidth,
} from "@/lib/jsonld";

interface PageMetadataInput {
  title: string;
  description: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export function createMetadata({
  title,
  description,
  path = "/",
  image = heroImage,
  imageAlt = heroImageAlt,
  imageWidth = heroImageWidth,
  imageHeight = heroImageHeight,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: business.name,
      title,
      description,
      url,
      images: [
        {
          url: ogImage,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}
