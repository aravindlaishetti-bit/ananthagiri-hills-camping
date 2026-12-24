import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { PageHero } from "@/components/ui/PageHero";
import { PageSchemas } from "@/components/ui/PageSchemas";
import { createMetadata } from "@/lib/metadata";
import { whatsappLink } from "@/lib/whatsapp";

const pageTitle = "Ananthagiri Hills Camping Packages & Prices";
const pageDescription =
  "Compare Ananthagiri Hills camping packages and prices, including Ananthagiri Hills lake view camping (₹2,000 adult / ₹1,200 child), Normal Camping (₹1,600 / ₹900) and New Year Lakeside Camping 2027 (₹2,699). Enquire on WhatsApp.";

export const metadata: Metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/packages",
});

const packageEnquiryMessage =
  "Hello Ananthagirihills Amazing Camping! I would like to enquire about camping packages, prices and availability. Please share the details.";

export default function PackagesPage() {
  return (
    <>
      <PageSchemas title={pageTitle} description={pageDescription} path="/packages" />
      <PageHero
        path="/packages"
        eyebrow="Camping packages"
        title="Find your perfect escape."
        description="Compare Ananthagiri Hills camping packages, prices and inclusions — from Lake View and Normal tent stays to New Year Lakeside Camping 2027."
        image="/images/packages/new-year/new2.jpeg"
        imageAlt="Lakeside camping at Ananthagirihills Amazing Camping"
        crumbs={[{ label: "Packages" }]}
        compact
      />

      <section className="border-b border-ink/10 bg-[#FCFAF6]">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center">
          <p className="text-sm leading-6 text-ink/75">
            Want the activity list, meal menus or itinerary?{" "}
            <Link
              href="/activities"
              className="inline-flex items-center gap-1 font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              Activities &amp; experience
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </p>
          <a
            href={whatsappLink(packageEnquiryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Enquire on WhatsApp
          </a>
        </div>
      </section>

      <PackagesSection />
      <FinalCta />
    </>
  );
}
