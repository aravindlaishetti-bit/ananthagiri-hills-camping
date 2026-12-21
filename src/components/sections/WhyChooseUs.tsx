import { BigWave, Flame, Mountain, TentTree, UsersRound, Utensils } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: BigWave,
    title: "Scenic lakeside setting",
    detail: "Nature, water and open skies create a calm backdrop for your camping trip.",
  },
  {
    icon: Flame,
    title: "Evenings around the fire",
    detail: "Bonfire evenings depend on weather and operator confirmation.",
  },
  {
    icon: TentTree,
    title: "Nature-focused stay",
    detail: "Tent camping close to the outdoors, with an honest, simple experience.",
  },
  {
    icon: UsersRound,
    title: "Made for groups",
    detail: "Outdoor games and activities that work well with friends and families.",
  },
  {
    icon: Mountain,
    title: "Adventure options",
    detail: "Rope activities are included; more adventures can be added on enquiry.",
  },
  {
    icon: Utensils,
    title: "Meals included",
    detail: "Hi-tea, dinner and breakfast, with the final menu confirmed for your date.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-pad border-y border-ink/20 bg-paper">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why choose us"
          title={<>Simple pleasures, beautifully organised.</>}
          description="A campsite experience built around nature, good company and time away from the city."
          align="center"
        />

        <div className="mt-14 grid gap-px overflow-hidden border border-ink/25 bg-ink/25 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, detail }, index) => (
            <Reveal key={title} delay={index * 0.05} className="h-full">
              <div className="flex h-full flex-col bg-paper p-6 transition-colors hover:bg-ink hover:text-paper sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-current">
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg text-current/60">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 text-xl sm:text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-current/65">{detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}



