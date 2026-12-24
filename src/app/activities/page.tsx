import type { Metadata } from "next";
import { ActivitiesExperience } from "@/components/sections/ActivitiesExperience";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { PageSchemas } from "@/components/ui/PageSchemas";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { createMetadata } from "@/lib/metadata";

const pageTitle = "Ananthagiri Hills Adventure Activities & Camping Experience";
const pageDescription =
  "Explore Ananthagiri Hills camping with activities: box cricket, volleyball, rope activities, paid adventure extras, dinner and breakfast menus, and the two-day camping itinerary in Vikarabad.";

export const metadata: Metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/activities",
});

export default function ActivitiesPage() {
  return (
    <>
      <PageSchemas title={pageTitle} description={pageDescription} path="/activities" />
      <PageHero
        path="/activities"
        eyebrow="Activities & experience"
        title="Play, dine and unwind by the lake."
        description="Included games, paid adventures, meal menus and a simple two-day schedule — all in one place."
        image="/images/activities/rope-activities.webp"
        imageAlt="Rope activity at Ananthagirihills Amazing Camping in Ananthagiri Hills"
        crumbs={[{ label: "Activities & experience" }]}
        compact
      />
      <ActivitiesExperience />
      <RelatedLinks
        title="Plan your camping trip"
        links={[
          { label: "Camping packages & prices", href: "/packages" },
          { label: "Camping FAQs", href: "/faq" },
          { label: "Contact & directions", href: "/contact" },
        ]}
      />
      <FinalCta />
    </>
  );
}
