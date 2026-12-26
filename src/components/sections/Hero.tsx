
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NewYearOfferBadge } from "@/components/ui/NewYearOfferBadge";
import { whatsappLink } from "@/lib/whatsapp";

const bookingMessage =
  "Hello Ananthagirihills Amazing Camping! I would like to know more about your camping packages and availability.";

const targetDate = new Date("2027-01-01T00:00:00+05:30").getTime();

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getCountdown(): Countdown {
  const difference = Math.max(0, targetDate - Date.now());

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function Hero() {
  const [countdown, setCountdown] = useState<Countdown>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => setCountdown(getCountdown());

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const countdownItems = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Minutes", value: countdown.minutes },
    { label: "Seconds", value: countdown.seconds },
  ];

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

      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/65 via-black/35 to-black/10" />
      <div className="absolute inset-0 z-10 bg-black/15" />

      <div className="relative z-20 mx-auto flex w-full max-w-[84rem] items-center justify-center">
        <div className="w-full max-w-[52rem] text-center text-white">
          <div className="mb-6 flex justify-center sm:mb-7">
            <NewYearOfferBadge />
          </div>

          <h1 className="mx-auto max-w-[52rem] font-display text-4xl font-medium leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
            Ananthagirihills Amazing Camping
          </h1>

          <p className="mx-auto mt-4 max-w-[52rem] font-display text-3xl font-medium leading-[1.05] tracking-[-0.045em] text-white sm:mt-5 sm:text-5xl lg:text-6xl">
            Adventure in Sight, Memories {" "}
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

          <div className="mx-auto ml-auto mt-9 max-w-[28rem] border-t border-white/35 pt-4">
            <p className="text-center text-[9px] font-semibold uppercase tracking-[0.22em] text-white/85">
              New Year Countdown
            </p>

            <div className="mt-4 grid grid-cols-4 gap-3">
              {countdownItems.map((item) => (
                <div
                  key={item.label}
                  className="border border-white/25 bg-black/25 px-2 py-2 text-center backdrop-blur-sm"
                >
                  <p className="font-display text-2xl font-medium leading-none text-white tabular-nums sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-[8px] uppercase tracking-[0.12em] text-white/75">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-2 text-center text-[9px] uppercase tracking-[0.16em] text-white/75">
              Welcoming 2027 January 1
            </p>
          </div>
        </div>

        <p className="absolute bottom-[-3.5rem] right-0 hidden text-[9px] font-semibold uppercase tracking-[0.28em] text-white/85 sm:block">
          A PLACE TO BREATHE. A MOMENT TO REMEMBER.
        </p>
      </div>
    </section>
  );
}



