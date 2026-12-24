import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Fish, Flame, TentTree, Trees } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const highlights = [
  { icon: Trees, label: "Nature-focused camping" },
  { icon: TentTree, label: "Comfortable tent stays" },
  { icon: Flame, label: "Bonfire evenings" },
  { icon: Fish, label: "Lakeside surroundings" },
];

export function AboutCampsite() {
  return (
    <section
      id="about-campsite"
      className="section-pad overflow-hidden bg-cream text-ink"
    >
      <div className="container-page">
        <div className="mb-12 flex flex-col justify-between gap-5 border-b border-ink/15 pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink/50">
              <span className="h-px w-8 bg-black" />
              Get to know us
            </p>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              A little closer
              <br />
              <span className="italic font-normal">to nature.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-ink/60">
            Tent camping in Ananthagiri Hills, Vikarabad, Telangana — close to
            nature, with lake view surroundings and direct WhatsApp booking.
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-black/5 sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src="/images/about/campsite-about.webp"
                  alt="Tent camping experience at Ananthagiri Hills"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-5 right-3 max-w-[220px] rounded-xl border border-ink/10 bg-cream p-5 shadow-lg sm:-right-5">
                <p className="font-display text-2xl leading-tight text-ink">
                  Make room for adventure.
                </p>
                <p className="mt-2 text-xs leading-5 text-ink/55">
                  Slow down, explore and enjoy the outdoors.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ink/45">
                The campsite experience
              </p>
              <h3 className="mt-5 font-display text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                More than camping.
                <span className="block italic font-normal">
                  It&apos;s an experience.
                </span>
              </h3>

              <p className="mt-6 text-sm leading-7 text-ink/65 sm:text-base sm:leading-8">
                Ananthagirihills Amazing Camping is a nature-focused Ananthagiri
                Hills stay in Vikarabad, near Hyderabad. Choose a Lake View or
                Normal camping package with outdoor games, rope activities and
                meals, then confirm your dates and inclusions directly with the
                campsite team on WhatsApp.
              </p>

              <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {highlights.map(({ icon: Icon, label }, index) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 border-b border-ink/15 py-4"
                  >
                    <span className="font-display text-xs italic text-ink/35">
                      0{index + 1}
                    </span>
                    <Icon
                      className="h-5 w-5 shrink-0 text-ink"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-ink">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-7 text-sm leading-7 text-ink/55">
                Enjoy an authentic outdoor atmosphere with tents, shared spaces,
                open-air activities and meals around the campsite.
              </p>

              <Link
                href="/about"
                className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-black px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-black/80"
              >
                Discover our story
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}



