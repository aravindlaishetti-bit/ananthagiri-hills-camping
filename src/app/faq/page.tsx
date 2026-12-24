import type { Metadata } from "next";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { PageSchemas } from "@/components/ui/PageSchemas";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { faqs } from "@/data/faqs";
import { faqSchema } from "@/lib/jsonld";
import { createMetadata } from "@/lib/metadata";

const pageTitle = "Ananthagiri Hills Camping FAQs, Prices & Booking";
const pageDescription =
  "Answers about Ananthagiri Hills camping prices, packages with activities, food, timings, washrooms, sunrise views, weekend stays, directions and WhatsApp booking in Vikarabad, Telangana.";

export const metadata: Metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageSchemas title={pageTitle} description={pageDescription} path="/faq" />
      <JsonLd id="faq-schema" data={faqSchema(faqs)} />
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
      <RelatedLinks
        title="Ready to plan?"
        links={[
          { label: "Compare camping packages & prices", href: "/packages" },
          { label: "Contact & Google Maps directions", href: "/contact" },
        ]}
      />
      <FinalCta />
    </>
  );
}



