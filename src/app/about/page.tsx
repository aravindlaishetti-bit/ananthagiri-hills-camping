import type { Metadata } from "next";
import { AboutCampsite } from "@/components/sections/AboutCampsite";
import { ExperienceHighlights } from "@/components/sections/ExperienceHighlights";
import { FinalCta } from "@/components/sections/FinalCta";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PageHero } from "@/components/ui/PageHero";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "About Us",
  description:
    "Learn about the nature-focused camping experience at Ananthagirihills Amazing Camping in Ananthagiri Hills, Vikarabad — tent stays, lakeside surroundings, outdoor games and meals.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        path="/about"
        eyebrow="About us"
        title="More Than Camping. It's An Experience."
        description="A nature-first campsite in Ananthagiri Hills, created for people who want to spend time outdoors, together."
        image="/images/about/campsite-about.webp"
        imageAlt="Tents at the Ananthagirihills Amazing Camping campsite in Ananthagiri Hills"
        crumbs={[{ label: "About" }]}
      />
      <AboutCampsite />
      <WhyChooseUs />
      <ExperienceHighlights />
      <FinalCta />
    </>
  );
}



