import type { Metadata } from "next";
import { TriangleExclamationPoint } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { safetyItems, safetyStatus } from "@/data/safety";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Safety & Important Information",
  description:
    "Important safety information for camping at Ananthagirihills Amazing Camping in Ananthagiri Hills, Vikarabad — supervision, lake safety, personal belongings and health disclosures.",
  path: "/safety",
});

export default function SafetyPage() {
  return (
    <>
      <PageHero
        path="/safety"
        eyebrow="Guest information"
        title="Safety & Important Information"
        description="A few practical points to help everyone enjoy the campsite responsibly."
        image="/images/camping/lakeview-nature.webp"
        imageAlt="Natural surroundings at Ananthagiri Hills"
        crumbs={[{ label: "Safety information" }]}
      />
      <section className="section-pad bg-paper">
        <div className="container-page max-w-4xl">
          <div className="flex gap-4 border border-ink bg-paper p-5 sm:p-6">
            <TriangleExclamationPoint className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
            <p className="text-sm leading-7 text-ink/70">{safetyStatus}</p>
          </div>

          <ul className="mt-8">
            {safetyItems.map((item, index) => (
              <li key={item} className="flex gap-5 border-b border-ink/25 py-5 sm:gap-7">
                <span className="font-display text-xl text-ink sm:text-2xl">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-sm leading-7 text-ink/70 sm:text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}



