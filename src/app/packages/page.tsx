import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { ItinerarySection } from "@/components/sections/ItinerarySection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { PageHero } from "@/components/ui/PageHero";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Camping Packages & Prices",
  description:
    "Explore five camping packages at Ananthagiri Hills, including New Year lakeside camping, lakeview, budget and premium stays. Enquire directly on WhatsApp.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <PageHero
        path="/packages"
        eyebrow="Camping packages"
        title="Find your perfect escape."
        description="Explore our camping experiences, compare prices and choose the stay that suits you."
        image="/images/camping/normal-camping.webp"
        imageAlt="Camping setup at Ananthagiri Hills"
        crumbs={[{ label: "Packages" }]}
      />
      <PackagesSection />
      <ItinerarySection />
      <FinalCta />
    </>
  );
}
