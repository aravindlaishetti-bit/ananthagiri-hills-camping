import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { business, footerNav } from "@/data/business";
import { whatsappLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-ink bg-paper text-ink">
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.2fr] lg:gap-10">
          <div>
            <Link href="/" className="inline-flex" aria-label="Ananthagirihills Amazing Camping home">
              <Image
                src="/images/ananthagiri-hills-logo.jpg"
                alt="Ananthagirihills Amazing Camping"
                width={240}
                height={150}
                sizes="(max-width: 640px) 210px, 240px"
                className="h-auto w-[210px] max-w-full object-contain sm:w-[240px]"
              />
            </Link>
            <p className="mt-4 font-display text-xl tracking-[-0.02em] text-ink">
              Ananthagirihills Amazing Camping
            </p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-ink/65">
              A nature-focused camping experience in Vikarabad, Telangana — lakeside surroundings, outdoor games,
              rope activities, food and evenings under the stars.
            </p>
            <a
              href={whatsappLink(
                "Hello Ananthagirihills Amazing Camping! I would like to enquire about camping. Please share the details.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary mt-7"
            >
              Enquire on WhatsApp
            </a>
          </div>

          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-ink">{group.title}</h2>
              <ul className="mt-6 space-y-3 text-sm text-ink/70">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex hover:text-ink hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-ink">Find &amp; contact</h2>
            <ul className="mt-6 space-y-4 text-sm text-ink/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                <span>{business.legalLocation}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                <a href={`tel:${business.phoneDial}`} className="hover:text-ink hover:underline">
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                <a href={`mailto:${business.email}`} className="break-all hover:text-ink hover:underline">
                  {business.email}
                </a>
              </li>
              <li>
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink hover:underline"
                >
                  Get directions <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink pt-7 text-xs text-ink/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href={business.designer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline decoration-ink underline-offset-4 hover:no-underline"
            >
              {business.designer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}



