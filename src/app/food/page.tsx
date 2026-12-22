import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { FoodSection } from "@/components/sections/FoodSection";
import { PageHero } from "@/components/ui/PageHero";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Food & Dining",
  description:
    "Hi-tea, dinner, breakfast and New Year menus at Ananthagirihills Amazing Camping in Ananthagiri Hills, Vikarabad. Dinner 8:30 PM–10:30 PM, breakfast 8:30 AM–10:00 AM. Menus are confirmed for your selected date.",
  path: "/food",
});

export default function FoodPage() {
  return (
    <>
      <PageHero
        path="/food"
        eyebrow="Food & dining"
        title="Meals that complete the experience."
        description="Hearty meals, clear timings and menu options that are confirmed with the campsite team for your date."
        image="/images/food/dinner.webp"
        imageAlt="Meal served at the Ananthagiri Hills campsite"
        crumbs={[{ label: "Food & dining" }]}
      />
      <FoodSection />
      <FinalCta />
    </>
  );
}



