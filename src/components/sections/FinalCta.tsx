import Image from "next/image";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { BookingForm } from "@/components/booking/BookingForm";
import { business } from "@/data/business";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCta() {
  return (
    <section className="section-pad border-t border-ink bg-paper">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <Reveal>
          <div className="image-frame aspect-[4/3] w-full">
            <Image
              src="/images/gallery/campsite-moment-11.webp"
              alt="Tents at the Ananthagiri Hills campsite"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <span className="eyebrow mt-10">Your next adventure</span>
          <h2 className="display-title mt-5">Let&apos;s plan your stay under the stars.</h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink/65">
            Tell us when you would like to come and how many guests are joining. The campsite team will confirm
            availability, inclusions and payment details directly on WhatsApp.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(
                "Hello Ananthagirihills Amazing Camping! I would like to enquire about camping. Please share availability, package inclusions and booking details.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Book via WhatsApp
            </a>
            <a href={`tel:${business.phoneDial}`} className="btn btn-secondary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {business.phoneDisplay}
            </a>
          </div>

          <a
            href={`mailto:${business.email}`}
            className="mt-6 inline-flex items-center gap-2 text-sm text-ink/70 underline decoration-ink/30 underline-offset-4 hover:text-ink"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {business.email}
          </a>

          <p className="mt-7 max-w-xl text-xs leading-6 text-ink/60">
            Your booking will be confirmed by the campsite team after availability and payment confirmation. Opening
            WhatsApp does not confirm a booking.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <BookingForm
            id="final-booking-enquiry"
            title="Start your camping enquiry"
            description="We will open WhatsApp with your details ready to send. No information is stored on this website."
            buttonLabel="Open WhatsApp enquiry"
          />
        </Reveal>
      </div>
    </section>
  );
}

