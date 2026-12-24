import Image from "next/image";
import { Clock3 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import {
  activityEnquiryNote,
  includedActivities,
  paidActivities,
} from "@/data/activities";
import { itinerary, itineraryDisclaimer } from "@/data/itinerary";
import { mealNote, meals } from "@/data/meals";
import type { Activity, Meal } from "@/types";

function SectionLabel({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-ink/10 pb-4">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h3 className="mt-3 font-display text-2xl font-medium text-ink sm:text-3xl">
          {title}
        </h3>
      </div>
    </div>
  );
}

function ActivityCard({
  activity,
  tier,
}: {
  activity: Activity;
  tier: "Included" | "Paid Extra";
}) {
  return (
    <article className="group flex flex-col border border-ink/10 bg-white transition-colors duration-300 hover:border-ink/40">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF9F6]">
        {activity.image ? (
          <Image
            src={activity.image}
            alt={activity.imageAlt ?? activity.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : null}
        <span
          className={`absolute left-2.5 top-2.5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] ${
            tier === "Included"
              ? "bg-[#171717] text-white"
              : "border border-ink/20 bg-white/95 text-[#171717]"
          }`}
        >
          {tier}
        </span>
      </div>
      <div className="p-3.5 sm:p-4">
        <h4 className="font-display text-base font-medium leading-snug text-ink sm:text-lg">
          {activity.name}
        </h4>
        <p className="mt-1 text-xs leading-5 text-ink/60">{activity.description}</p>
      </div>
    </article>
  );
}

function MenuCard({ meal }: { meal: Meal }) {
  const items = meal.menuOptions?.flatMap((option) => option.items) ?? meal.items;

  return (
    <Reveal>
      <article className="flex h-full flex-col border border-ink/10 bg-white">
        <div className="relative aspect-[16/9] overflow-hidden bg-[#FAF9F6]">
          {meal.image ? (
            <Image
              src={meal.image}
              alt={meal.imageAlt ?? `Meals at the campsite: ${meal.name}`}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/10 pb-4">
            <h4 className="font-display text-2xl text-ink">{meal.name}</h4>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/65">
              <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              {meal.timing}
            </p>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {items.map((item) => (
              <li
                key={item}
                className="border border-ink/10 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-ink/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

export function ActivitiesExperience() {
  const dinner = meals.find((meal) => meal.id === "dinner");
  const breakfast = meals.find((meal) => meal.id === "breakfast");

  return (
    <section id="activities" className="bg-white py-14 sm:py-18 lg:py-20">
      <div className="container-page">
        <Reveal>
          <span className="eyebrow">Activities &amp; experience</span>
          <h2 className="display-title mt-4 max-w-3xl">
            Everything that makes a stay memorable.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/60 sm:text-base">
            A quick guide to Ananthagiri Hills adventure activities, dinner and breakfast menus, and the two-day Ananthagiri Hills camping experience in Vikarabad.
          </p>
        </Reveal>

        {/* A. Activities & Adventures */}
        <div className="mt-10">
          <SectionLabel eyebrow="Activities & adventures" title="Play and explore" />

          <div className="mb-6">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
              Included with Camping
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {includedActivities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} tier="Included" />
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">
              Paid Adventures
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {paidActivities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} tier="Paid Extra" />
              ))}
            </div>
            <p className="mt-4 border-l-2 border-ink/25 pl-4 text-xs leading-6 text-ink/60">
              {activityEnquiryNote}
            </p>
          </div>
        </div>

        {/* B. Food & Dining */}
        <div id="food" className="mt-12 border-t border-ink/10 pt-10 sm:mt-14 sm:pt-12">
          <SectionLabel eyebrow="Food & dining" title="Dinner and breakfast" />
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {dinner ? <MenuCard meal={dinner} /> : null}
            {breakfast ? <MenuCard meal={breakfast} /> : null}
          </div>
          <p className="mt-4 text-xs leading-6 text-ink/60">{mealNote}</p>
        </div>

        {/* C. Camping Experience – Itinerary */}
        <div id="experience" className="mt-12 border-t border-ink/10 pt-10 sm:mt-14 sm:pt-12">
          <SectionLabel eyebrow="Camping experience" title="Itinerary" />
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {itinerary.map((day, dayIndex) => (
              <Reveal key={day.id} delay={dayIndex * 0.08}>
                <div className="h-full border border-ink/10 bg-[#FCFAF6] p-5 sm:p-6">
                  <h4 className="font-display text-xl text-ink">{day.label}</h4>
                  <ol className="relative mt-5 space-y-4 border-l border-ink/20 pl-5">
                    {day.stops.map((stop) => (
                      <li key={`${day.id}-${stop.time}`} className="relative">
                        <span
                          className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-[#FCFAF6]"
                          aria-hidden="true"
                        />
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink/55">
                          {stop.time}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-ink">
                          {stop.title}
                        </p>
                        {stop.detail ? (
                          <p className="mt-0.5 text-xs leading-5 text-ink/60">
                            {stop.detail}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 border border-ink/10 bg-[#FAF9F6] px-4 py-3 text-xs leading-6 text-ink/60">
            <span className="font-semibold text-ink">Please note: </span>
            {itineraryDisclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
