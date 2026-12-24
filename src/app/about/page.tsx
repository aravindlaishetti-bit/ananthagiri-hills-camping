import type { Metadata } from "next";
import { AboutCampsite } from "@/components/sections/AboutCampsite";
import { ExperienceHighlights } from "@/components/sections/ExperienceHighlights";
import { FinalCta } from "@/components/sections/FinalCta";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PageHero } from "@/components/ui/PageHero";
import { PageSchemas } from "@/components/ui/PageSchemas";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { createMetadata } from "@/lib/metadata";

const pageTitle = "About Ananthagirihills Amazing Camping | Ananthagiri Hills";
const pageDescription =
  "About Ananthagirihills Amazing Camping in Ananthagiri Hills, Vikarabad, Telangana — tent stays, lake view surroundings, outdoor games, rope activities, meals and direct WhatsApp booking.";

export const metadata: Metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageSchemas title={pageTitle} description={pageDescription} path="/about" />
      <PageHero
        path="/about"
        eyebrow="About us"
        title="More Than Camping. It's An Experience."
        description="A nature-first tent campsite in Ananthagiri Hills, Vikarabad, Telangana, created for people who want to spend time outdoors, together."
        image="/images/about/campsite-about.webp"
        imageAlt="Tents at the Ananthagirihills Amazing Camping campsite in Ananthagiri Hills"
        crumbs={[{ label: "About" }]}
      />
      <AboutCampsite />
      <WhyChooseUs />
      <ExperienceHighlights />
      <RelatedLinks
        title="Explore more"
        links={[
          { label: "Ananthagiri Hills camping packages & prices", href: "/packages" },
          { label: "Activities & experience", href: "/activities" },
        ]}
      />
      <FinalCta />
    </>
  );
}



