import type { Metadata } from "next";
import { ActivitiesSection } from "@/components/sections/ActivitiesSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Activities & Adventures",
  description:
    "Box cricket, volleyball and rope activities are included with Lake View Camping at Ananthagirihills Amazing Camping, Ananthagiri Hills, Vikarabad. ATV rides, dirt bikes, paintball and archery are available as paid extras.",
  path: "/activities",
});

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        path="/activities"
        eyebrow="Activities & adventures"
        title="Outdoor fun for every kind of traveller."
        description="A clear separation between included activities and paid extras, so you know exactly what to expect."
        image="/images/activities/rope-activities.webp"
        imageAlt="Rope activity at Ananthagiri Hills"
        crumbs={[{ label: "Activities" }]}
      />
      <ActivitiesSection />
      <FinalCta />
    </>
  );
}



