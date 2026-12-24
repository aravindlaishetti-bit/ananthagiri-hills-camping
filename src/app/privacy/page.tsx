import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { PageSchemas } from "@/components/ui/PageSchemas";
import { privacySections } from "@/data/policies";
import { createMetadata } from "@/lib/metadata";

const pageTitle = "Privacy Policy | Ananthagirihills Amazing Camping";
const pageDescription =
  "How camping enquiry information is handled on the Ananthagirihills Amazing Camping website in Ananthagiri Hills, Vikarabad, Telangana.";

export const metadata: Metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageSchemas title={pageTitle} description={pageDescription} path="/privacy" />
      <PageHero
        path="/privacy"
        eyebrow="Legal"
        title="Privacy Policy"
        description="A simple explanation of how information is handled when you contact us through this website."
        image="/images/camping/lakeview-nature.webp"
        imageAlt="Nature at Ananthagiri Hills"
        crumbs={[{ label: "Privacy policy" }]}
      />
      <section className="section-pad bg-paper">
        <div className="container-page max-w-4xl">
          <div>
            {privacySections.map((section) => (
              <div key={section.heading} className="border-b border-ink/25 py-7 first:pt-0">
                <h2 className="text-2xl text-ink sm:text-3xl">{section.heading}</h2>
                <p className="mt-3 text-base leading-7 text-ink/65">{section.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 border border-ink bg-paper p-5 text-xs leading-6 text-ink/60">
            This policy applies to this website only. WhatsApp and other third-party services have their own privacy
            terms.
          </p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}



