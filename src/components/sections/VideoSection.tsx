import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

const outdoorExperienceImages = [
  {
    src: "/images/camping-gallery/ananthagiri-hills-camping-moment-01.webp",
    alt: "Camping moments at Ananthagirihills Amazing Camping in Ananthagiri Hills",
    width: 1344,
    height: 756,
    caption: "Campsite moments",
  },
  {
    src: "/images/camping/tent-stay.webp",
    alt: "Tent stay surrounded by nature at Ananthagiri Hills",
    width: 1248,
    height: 832,
    caption: "Tent stays in nature",
  },
  {
    src: "/images/gallery/campsite-moment-14.webp",
    alt: "Bonfire evening at the Ananthagiri Hills campsite",
    width: 640,
    height: 640,
    caption: "Bonfire evenings",
  },
  {
    src: "/images/gallery/campsite-moment-04.webp",
    alt: "Guests enjoying outdoor activities at Ananthagiri Hills",
    width: 1200,
    height: 800,
    caption: "Outdoor activities",
  },
  {
    src: "/images/camping-gallery/ananthagiri-hills-camping-moment-04.webp",
    alt: "Lakeside camping atmosphere at Ananthagirihills Amazing Camping",
    width: 1280,
    height: 960,
    caption: "Lakeside atmosphere",
  },
  {
    src: "/images/gallery/campsite-moment-17.webp",
    alt: "Natural surroundings around the Ananthagiri Hills campsite",
    width: 832,
    height: 1248,
    caption: "Nature around camp",
  },
] as const;

export function VideoSection() {
  return (
    <section id="outdoor-experiences" className="section-pad bg-paper">
      <div className="container-page">
        <SectionHeading
          eyebrow="Outdoor experiences"
          title={<>Camping &amp; Outdoor Experiences</>}
          description="A longer look at the outdoor activities, nature and atmosphere of an Ananthagiri Hills stay."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[180px]">
          {outdoorExperienceImages.map((image, index) => {
            const layout =
              index === 0
                ? "lg:col-span-7 lg:row-span-2"
                : index === 1
                  ? "lg:col-span-5 lg:row-span-2"
                  : index === 5
                    ? "lg:col-span-5 lg:row-span-2"
                    : "lg:col-span-4 lg:row-span-1";

            return (
              <figure
                key={image.src}
                className={`group relative overflow-hidden border border-ink/10 bg-ink/5 ${layout} ${
                  index === 0 || index === 1 || index === 5 ? "min-h-[300px] sm:min-h-[360px] lg:min-h-0" : "min-h-[220px] sm:min-h-[260px] lg:min-h-0"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 1024px) 100vw, 58vw"
                      : index === 1 || index === 5
                        ? "(max-width: 1024px) 100vw, 42vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85">
                    {image.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
