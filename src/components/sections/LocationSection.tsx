import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { business } from "@/data/business";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const contacts = [
  {
    icon: Phone,
    label: "Call",
    value: business.phoneDisplay,
    href: `tel:${business.phoneDial}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: business.email,
    href: `mailto:${business.email}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: business.phoneDisplay,
    href: whatsappLink(
      "Hello Ananthagirihills Amazing Camping! I would like to know the route and directions to the campsite.",
    ),
  },
];

export function LocationSection() {
  return (
    <section id="location" className="section-pad border-t border-ink/20 bg-paper">
      <div className="container-page">
        <SectionHeading
          eyebrow="Location & directions"
          title={<>Find us in the heart of Ananthagiri Hills.</>}
          description="Camping in Ananthagiri Hills, Vikarabad, Telangana, near Hyderabad. Use the Google Maps directions link below to reach the campsite."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <Reveal>
            <div className="relative">
              <div className="image-frame aspect-[4/3] w-full sm:aspect-[16/11]">
                <Image
                  src="/images/camping/lakeview-nature.webp"
                  alt="Forest and hill surroundings at Ananthagiri Hills"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
              <div className="relative -mt-8 mx-4 flex flex-col gap-4 border border-ink bg-paper p-5 sm:-mt-10 sm:mx-8 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <MapPin className="h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                  Ananthagiri Hills, Vikarabad, Telangana
                </p>
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn shrink-0 text-xs sm:text-[0.78rem]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get directions on Google Maps
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="surface-card h-full p-6 sm:p-8">
              <span className="eyebrow">Direct contact</span>
              <h3 className="mt-5 text-2xl text-ink sm:text-3xl">Talk to the campsite team.</h3>
              <p className="mt-3 text-sm leading-7 text-ink/65">
                For directions, package details or current availability, contact us directly. We reply through the
                channels below.
              </p>

              <div className="mt-7 space-y-3">
                {contacts.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-start gap-4 border border-ink/25 bg-paper p-4 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-ink transition-colors group-hover:text-paper" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-current/55">
                        {label}
                      </span>
                      <span className="mt-1 block break-all text-sm font-semibold text-current">{value}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}



