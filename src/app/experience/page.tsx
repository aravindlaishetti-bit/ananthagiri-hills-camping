import type { Metadata } from "next";
import { ExperienceHighlights } from "@/components/sections/ExperienceHighlights";
import { FinalCta } from "@/components/sections/FinalCta";
import { ItinerarySection } from "@/components/sections/ItinerarySection";
import { PageHero } from "@/components/ui/PageHero";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Camping Experience & Itinerary",
  description:
    "An indicative camping itinerary at Ananthagirihills Amazing Camping in Ananthagiri Hills, Vikarabad — arrival, hi-tea, outdoor games, dinner, campfire, breakfast and checkout. Timings are confirmed by the operator.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        path="/experience"
        eyebrow="Camping experience"
        title="From arrival to departure, every moment counts."
        description="An indicative two-day camping schedule, shaped around outdoor time, meals and rest."
        image="/images/gallery/campsite-moment-09.webp"
        imageAlt="Group activity at Ananthagiri Hills"
        crumbs={[{ label: "Experience" }]}
      />
      <ItinerarySection />
      <ExperienceHighlights />
      <FinalCta />
    </>
  );
}



