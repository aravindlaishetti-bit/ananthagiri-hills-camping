import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { itinerary, itineraryDisclaimer } from "@/data/itinerary";

export function ItinerarySection() {
  return (
    <section id="experience" className="section-pad bg-paper">
      <div className="container-page">
        <SectionHeading
          eyebrow="Camping experience"
          title={<>A day that unfolds at nature&apos;s pace.</>}
          description="An indicative itinerary for a relaxed overnight camping experience at Ananthagiri Hills."
        />

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {itinerary.map((day, dayIndex) => (
            <Reveal key={day.id} delay={dayIndex * 0.1}>
              <div className="flex h-full flex-col border border-ink/25 bg-paper p-6 sm:p-8">
                <div className="flex min-h-16 items-center justify-between gap-4 border-b border-ink/20 pb-5">
                  <h3 className="text-lg font-semibold text-ink sm:text-xl">
                    {day.label}
                  </h3>
                  <span className="shrink-0 font-display text-2xl text-ink sm:text-3xl">
                    0{dayIndex + 1}
                  </span>
                </div>

                <ol className="relative mt-7 flex-1 space-y-7 pl-6">
                  <span
                    className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px bg-ink/30"
                    aria-hidden="true"
                  />

                  {day.stops.map((stop, index) => (
                    <li key={`${day.id}-${index}`} className="relative">
                      <span
                        className="absolute -left-6 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-ink bg-paper"
                        aria-hidden="true"
                      />
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink">
                        {stop.time}
                      </p>
                      <h4 className="mt-1.5 text-base font-semibold text-ink">
                        {stop.title}
                      </h4>
                      <p className="mt-1 text-sm leading-6 text-ink/65">
                        {stop.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-7 border border-ink/20 bg-paper p-5 text-xs leading-6 text-ink/65">
          <span className="font-semibold text-ink">Please note: </span>
          {itineraryDisclaimer}
        </p>
      </div>
    </section>
  );
}
