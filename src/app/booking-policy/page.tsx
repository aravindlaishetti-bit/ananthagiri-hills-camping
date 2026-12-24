import type { Metadata } from "next";
import { Info } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { PageSchemas } from "@/components/ui/PageSchemas";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { bookingPolicy, bookingPolicyStatus } from "@/data/policies";
import { createMetadata } from "@/lib/metadata";

const pageTitle = "Camping Booking & Cancellation Policy | Ananthagiri Hills";
const pageDescription =
  "Reference booking and cancellation information for Ananthagiri Hills camping at Ananthagirihills Amazing Camping, Vikarabad. Older terms are pending reconfirmation by the campsite team.";

export const metadata: Metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/booking-policy",
});

const points = [
  { label: "Advance payment", value: bookingPolicy.advance },
  { label: "Balance payment", value: bookingPolicy.balance },
  { label: "Cancellation before the camping date", value: bookingPolicy.cancellation },
  { label: "Same-day cancellation", value: bookingPolicy.sameDay },
];

export default function BookingPolicyPage() {
  return (
    <>
      <PageSchemas title={pageTitle} description={pageDescription} path="/booking-policy" />
      <PageHero
        path="/booking-policy"
        eyebrow="Booking information"
        title="Booking & Cancellation Policy"
        description="Reference information based on earlier campsite terms, published for client review."
        image="/images/gallery/campsite-moment-08.webp"
        imageAlt="Tent at the campsite"
        crumbs={[{ label: "Booking & cancellation" }]}
      />
      <section className="section-pad bg-paper">
        <div className="container-page max-w-4xl">
          <div className="flex gap-4 border border-ink bg-paper p-5 sm:p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
            <p className="text-sm leading-7 text-ink/70">{bookingPolicyStatus}</p>
          </div>

          <div className="mt-8">
            {points.map((point, index) => (
              <div key={point.label} className="flex gap-5 border-b border-ink/25 py-6 first:pt-0 sm:gap-7">
                <span className="font-display text-xl text-ink sm:text-2xl">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="text-lg text-ink sm:text-xl">{point.label}</h2>
                  <p className="mt-2 text-base leading-7 text-ink/65">{point.value}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 border-t border-ink pt-6 text-xs leading-6 text-ink/60">{bookingPolicy.note}</p>
        </div>
      </section>
      <RelatedLinks
        links={[
          { label: "Ananthagiri Hills camping FAQs", href: "/faq" },
          { label: "Camping packages & prices", href: "/packages" },
        ]}
      />
      <FinalCta />
    </>
  );
}



