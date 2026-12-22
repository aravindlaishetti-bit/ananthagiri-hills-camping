import type { Metadata } from "next";
import Script from "next/script";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/ui/PageHero";
import { faqs } from "@/data/faqs";
import { faqSchema } from "@/lib/jsonld";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about Ananthagirihills Amazing Camping camping prices, included activities, paid extras, meals, timings, washrooms, safety and WhatsApp booking.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <Script id="faq-schema-page" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema(faqs))}
      </Script>
      <PageHero
        path="/faq"
        eyebrow="FAQs"
        title="Good questions deserve clear answers."
        description="Everything you may want to know before starting your camping enquiry."
        image="/images/gallery/campsite-moment-03.webp"
        imageAlt="Campsite moment at Ananthagiri Hills"
        crumbs={[{ label: "FAQs" }]}
      />
      <FaqSection />
      <FinalCta />
    </>
  );
}



