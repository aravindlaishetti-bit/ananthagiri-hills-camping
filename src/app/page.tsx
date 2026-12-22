import Script from "next/script";
import { AboutCampsite } from "@/components/sections/AboutCampsite";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { ExperienceHighlights } from "@/components/sections/ExperienceHighlights";
import { FaqSection } from "@/components/sections/FaqSection";
import { FoodSection } from "@/components/sections/FoodSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { GuestReviews } from "@/components/sections/GuestReviews";
import { Hero } from "@/components/sections/Hero";
import { ItinerarySection } from "@/components/sections/ItinerarySection";
import { LocationSection } from "@/components/sections/LocationSection";
import { NewYearCampaign } from "@/components/sections/NewYearCampaign";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { VideoSection } from "@/components/sections/VideoSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { faqs } from "@/data/faqs";
import { faqSchema, offersSchema } from "@/lib/jsonld";

export default function HomePage() {
  return (
    <>
      <Script id="offers-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(offersSchema())}
      </Script>
      <Script id="faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema(faqs))}
      </Script>

      <div id="home"><Hero /></div>
      <TrustIndicators />
      <AboutCampsite />
      <PackagesSection />
      <NewYearCampaign />
      <ActivitiesSection />
      <FoodSection />
      <ItinerarySection />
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





