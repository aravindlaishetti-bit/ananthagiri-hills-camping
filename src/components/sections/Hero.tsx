import Image from "next/image";
import Link from "next/link";
import { NewYearOfferBadge } from "@/components/ui/NewYearOfferBadge";
import { whatsappLink } from "@/lib/whatsapp";

const bookingMessage =
  "Hello Ananthagirihills Amazing Camping! I would like to know more about your camping packages and availability.";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-36px)] items-center overflow-hidden bg-[#171717] px-6 pb-16 pt-28 sm:px-10 sm:pb-20 sm:pt-32 lg:px-16 lg:pb-24 lg:pt-36">
      <Image
        src="/images/hero/ananthagiri-hills-lakeside-campsite-hero.png"
        alt="Ananthagirihills Amazing Camping campsite surrounded by nature in Ananthagiri Hills"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-center"
      />

      <div className="relative z-20 mx-auto flex w-full max-w-[84rem] items-center justify-center">
        <div className="w-full max-w-[52rem] text-center text-white">
          <div className="mb-6 flex justify-center sm:mb-7">
            <NewYearOfferBadge />
          </div>

          <h1 className="mx-auto max-w-[52rem] font-display text-4xl font-medium leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
            Ananthagirihills Amazing Camping
          </h1>

          <p className="mx-auto mt-4 max-w-[52rem] font-display text-3xl font-medium leading-[1.05] tracking-[-0.045em] text-white sm:mt-5 sm:text-5xl lg:text-6xl">
            Adventure in Sight, Memories{" "}
            <span className="font-normal italic">for Life.</span>
          </p>

          <p className="mx-auto mt-4 max-w-2xl font-display text-lg font-medium italic leading-snug tracking-[0.01em] text-white/95 sm:mt-5 sm:text-2xl sm:leading-snug lg:text-[2rem]">
            Heaven Lakeside Views &amp; Resort Experiences
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4">
            <a
              href={whatsappLink(bookingMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center bg-white px-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717] transition-colors hover:bg-white/90 sm:text-xs"
            >
              Enquire on WhatsApp
            </a>

            <Link
              href="/#packages"
              className="inline-flex min-h-12 items-center justify-center border border-white/65 bg-black/10 px-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#171717] sm:text-xs"
            >
              View packages
            </Link>
          </div>
        </div>

        <p className="absolute bottom-[-3.5rem] right-0 hidden text-[9px] font-semibold uppercase tracking-[0.28em] text-white/85 sm:block">
          A PLACE TO BREATHE. A MOMENT TO REMEMBER.
        </p>
      </div>
    </section>
  );
}
