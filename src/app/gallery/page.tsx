import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { GallerySection } from "@/components/sections/GallerySection";
import { PageHero } from "@/components/ui/PageHero";
import { PageSchemas } from "@/components/ui/PageSchemas";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { VideoSection } from "@/components/sections/VideoSection";
import { createMetadata } from "@/lib/metadata";

const pageTitle = "Ananthagiri Hills Camping Photos & Videos";
const pageDescription =
  "Browse Ananthagiri Hills camping photos and videos from Ananthagirihills Amazing Camping in Vikarabad — tent stays, lake view surroundings, outdoor activities, food and bonfire evenings.";

export const metadata: Metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageSchemas title={pageTitle} description={pageDescription} path="/gallery" />
      <PageHero
        path="/gallery"
        eyebrow="Experience gallery"
        title="Moments worth remembering."
        description="A look at the campsite through the photographs supplied by the client. Tap any image for a full-screen view."
        image="/images/gallery/campsite-moment-14.webp"
        imageAlt="Bonfire at the Ananthagiri Hills campsite"
        crumbs={[{ label: "Gallery" }]}
      />
      <GallerySection />
      <VideoSection />
      <RelatedLinks
        title="Plan your visit"
        links={[
          { label: "Ananthagiri Hills camping activities", href: "/activities" },
          { label: "Camping packages & prices", href: "/packages" },
        ]}
      />
      <FinalCta />
    </>
  );
}



