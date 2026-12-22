import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { ItinerarySection } from "@/components/sections/ItinerarySection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { PageHero } from "@/components/ui/PageHero";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Camping Packages & Prices",
  description:
    "Compare camping packages and prices at Ananthagirihills Amazing Camping in Ananthagiri Hills, Vikarabad — New Year Lakeside Camping 2027 at ₹2,699 per person, Lake View Camping from ₹2,000 per adult and Normal Camping from ₹1,600 per adult. Enquire on WhatsApp.",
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
