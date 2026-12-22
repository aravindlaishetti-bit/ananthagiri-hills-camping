import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { GallerySection } from "@/components/sections/GallerySection";
import { PageHero } from "@/components/ui/PageHero";
import { VideoSection } from "@/components/sections/VideoSection";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Photo & Video Gallery",
  description:
    "Browse campsite photographs from Ananthagirihills Amazing Camping in Ananthagiri Hills, Vikarabad — tents, nature, outdoor activities, food and bonfire evenings.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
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
      <FinalCta />
    </>
  );
}



