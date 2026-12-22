
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BookingForm } from "@/components/booking/BookingForm";
import { Reveal } from "@/components/ui/Reveal";
import { business } from "@/data/business";

const campaignExpired =
  new Date(business.campaign.endsOn).getTime() <= Date.now();

export function NewYearCampaign() {
  if (!business.campaign.enabled || campaignExpired) return null;

  return (
    <section className="section-pad overflow-hidden border-y border-ink/15 bg-cream text-ink">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-6">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em]">
              {business.campaign.label}
            </span>
            <span className="text-xs uppercase tracking-[0.16em] text-ink/45">
              A special outdoor experience
            </span>
          </div>

          <div className="grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-16">
            <div>
              <h2 className="max-w-3xl font-display text-4xl font-medium leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                {business.campaign.heading}
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-7 text-ink/60 sm:text-base sm:leading-8">
                {business.campaign.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5 border-y border-ink/15 py-6">
                <div>
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink/45">
                    Per person
                  </span>
                  <span className="mt-2 block font-display text-4xl tracking-tight sm:text-5xl">
                    {"₹"}{business.campaign.price.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="h-12 w-px bg-black/15" />

                <div className="max-w-xs">
                  <p className="text-xs leading-5 text-ink/60">
                    Lakeside views, outdoor experiences and food.
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-lg text-xs leading-6 text-ink/50">
                Date, guest count and final inclusions are confirmed directly
                by the campsite team. No availability is implied.
              </p>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-black/5 sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src="/images/campaign/new-year-bonfire.webp"
                  alt="New Year bonfire camping experience at Ananthagirihills Amazing Camping, Ananthagiri Hills"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 rounded-xl border border-white/20 bg-black/85 p-5 text-white backdrop-blur-sm">
                <div>
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/60">
                    Celebrate outdoors
                  </p>
                  <p className="mt-1 font-display text-xl">
                    Memories around the bonfire.
                  </p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0" />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border-t border-ink/15 pt-12">
            <div className="mb-8">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink/45">
                Start planning
              </p>
              <h3 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                Make your New Year memorable.
              </h3>
            </div>

            <BookingForm
              id="new-year-enquiry"
              initialPackage="new-year"
              title="Enquire for New Year camping"
              description="Tell us your preferred date and guest count. We will open WhatsApp with your enquiry ready to send."
              buttonLabel={business.campaign.enquiryLabel}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
