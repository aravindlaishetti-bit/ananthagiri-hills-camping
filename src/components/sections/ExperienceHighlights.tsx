
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const photos = [
  {
    src: "/images/camping-gallery/ananthagiri-hills-camping-moment-04.webp",
    alt: "Lakeside camping at Ananthagirihills Amazing Camping",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/images/camping-gallery/ananthagiri-hills-camping-moment-05.webp",
    alt: "Nature surrounding the Ananthagiri Hills campsite",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/camping-gallery/ananthagiri-hills-camping-moment-07.webp",
    alt: "Lakeside surroundings at Ananthagirihills Amazing Camping",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/camping-gallery/ananthagiri-hills-camping-moment-10.webp",
    alt: "Guests enjoying a group camping stay at Ananthagiri Hills",
    className: "col-span-3 row-span-1",
  },
];

export function ExperienceHighlights() {
  return (
    <section className="section-pad border-y border-ink/20 bg-paper">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Experience highlights"
            title={<>Memories are made in the wilderness.</>}
            description="From the first hi-tea to the final morning activities, the camping experience is about being outdoors together."
          />
          <p className="mt-5 max-w-xl text-sm leading-7 text-ink/60">
            We don&apos;t publish testimonials until they are verified and approved by the client.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid h-[26rem] grid-cols-3 grid-rows-3 gap-2 sm:h-[32rem] sm:gap-3">
            {photos.map((photo) => (
              <div
                key={photo.src}
                className={`relative overflow-hidden border border-ink ${photo.className}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
