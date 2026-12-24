import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { BookingForm } from "@/components/booking/BookingForm";
import { LocationSection } from "@/components/sections/LocationSection";
import { PageHero } from "@/components/ui/PageHero";
import { PageSchemas } from "@/components/ui/PageSchemas";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { business } from "@/data/business";
import { createMetadata } from "@/lib/metadata";

const pageTitle = "Contact & Directions | Ananthagiri Hills Camping";
const pageDescription =
  "Direct Ananthagiri Hills resort booking and camping enquiries on WhatsApp (+91 6305519393), phone or email. Get Google Maps directions to Ananthagirihills Amazing Camping in Ananthagiri Hills, Vikarabad, Telangana.";

export const metadata: Metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageSchemas title={pageTitle} description={pageDescription} path="/contact" />
      <PageHero
        path="/contact"
        eyebrow="Contact us"
        title="We're here to help you plan."
        description="Reach the campsite team directly for availability, package details and directions."
        image="/images/camping/lakeview-nature.webp"
        imageAlt="Natural surroundings at Ananthagiri Hills"
        crumbs={[{ label: "Contact" }]}
      />
      <LocationSection />

      <section className="section-pad border-t border-ink/20 bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <span className="eyebrow">Start an enquiry</span>
            <h2 className="display-title mt-5">Tell us how you would like to camp.</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-ink/65">
              The form prepares a WhatsApp message for you. Nothing is stored on this website, and your booking is
              confirmed only after the campsite team checks availability and payment.
            </p>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary mt-8"
            >
              Open Google Maps directions
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <BookingForm
            id="contact-booking-enquiry"
            title="WhatsApp booking enquiry"
            description="Fill in the details and WhatsApp will open with your message ready to send."
          />
        </div>
      </section>
      <RelatedLinks
        title="Before you enquire"
        links={[
          { label: "Ananthagiri Hills camping packages & prices", href: "/packages" },
          { label: "Frequently asked questions", href: "/faq" },
        ]}
      />
    </>
  );
}



