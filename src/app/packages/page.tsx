import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { ItinerarySection } from "@/components/sections/ItinerarySection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { PageHero } from "@/components/ui/PageHero";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Camping Packages & Prices",
  description:
    "Explore camping packages at Ananthagirihills Amazing Camping, including New Year Lakeside Camping 2027, Normal Camping and Lake View Camping. Enquire directly on WhatsApp.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <PageHero
        path="/packages"
        eyebrow="Camping packages"
        title="Find your perfect escape."
        description="Explore our camping experiences, compare prices and choose the stay that suits you — including our New Year Lakeside Camping 2027 special."
        image="/images/packages/new-year/new2.jpeg"
        imageAlt="Lakeside camping at Ananthagirihills Amazing Camping"
        crumbs={[{ label: "Packages" }]}
      />
      <PackagesSection />
      <ItinerarySection />
      <FinalCta />
    </>
  );
}
