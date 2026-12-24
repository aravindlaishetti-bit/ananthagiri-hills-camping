import type { Metadata } from "next";
import { AboutCampsite } from "@/components/sections/AboutCampsite";
import { ActivitiesExperience } from "@/components/sections/ActivitiesExperience";
import { ExperienceHighlights } from "@/components/sections/ExperienceHighlights";
import { FaqSection } from "@/components/sections/FaqSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { GuestReviews } from "@/components/sections/GuestReviews";
import { Hero } from "@/components/sections/Hero";
import { LocationSection } from "@/components/sections/LocationSection";
import { NewYearCampaign } from "@/components/sections/NewYearCampaign";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageSchemas } from "@/components/ui/PageSchemas";
import { VideoSection } from "@/components/sections/VideoSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { packagesSchema } from "@/lib/jsonld";
import { createMetadata } from "@/lib/metadata";

const pageTitle = "Ananthagiri Hills Camping | Ananthagirihills Amazing Camping";
const pageDescription =
  "Camping in Ananthagiri Hills, Vikarabad, Telangana with lake view tent stays, outdoor activities, meals and direct WhatsApp booking. Compare Ananthagiri Hills camping packages and prices.";

export const metadata: Metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <PageSchemas title={pageTitle} description={pageDescription} path="/" />
      <JsonLd id="packages-schema" data={packagesSchema()} />

      <div id="home"><Hero /></div>
      <TrustIndicators />
      <PackagesSection />
      <NewYearCampaign />
      <AboutCampsite />
      <ActivitiesExperience />
      <GallerySection />
      <VideoSection />
      <GuestReviews />
      <WhyChooseUs />
      <ExperienceHighlights />
      <LocationSection />
      <FaqSection limit={8} />
    </>
  );
}
