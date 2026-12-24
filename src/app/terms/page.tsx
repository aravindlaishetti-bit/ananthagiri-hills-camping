import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { PageSchemas } from "@/components/ui/PageSchemas";
import { terms } from "@/data/policies";
import { createMetadata } from "@/lib/metadata";

const pageTitle = "Terms & Conditions | Ananthagirihills Amazing Camping";
const pageDescription =
  "Terms and conditions for Ananthagiri Hills camping enquiries and bookings at Ananthagirihills Amazing Camping, Vikarabad, Telangana.";

export const metadata: Metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageSchemas title={pageTitle} description={pageDescription} path="/terms" />
      <PageHero
        path="/terms"
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Please read these points before starting your camping enquiry."
        image="/images/gallery/campsite-moment-10.webp"
        imageAlt="Tent stay at Ananthagiri Hills"
        crumbs={[{ label: "Terms & conditions" }]}
      />
      <section className="section-pad bg-paper">
        <div className="container-page max-w-4xl">
          <ol>
            {terms.map((term, index) => (
              <li key={term} className="flex gap-5 border-b border-ink/25 py-6 first:pt-0 sm:gap-7">
                <span className="font-display text-xl text-ink sm:text-2xl">{String(index + 1).padStart(2, "0")}</span>
                <p className="text-base leading-7 text-ink/70">{term}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 border-t border-ink pt-6 text-xs leading-6 text-ink/60">
            Final terms for your booking are shared by the campsite team during the enquiry and may differ from these
            general website terms.
          </p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}



