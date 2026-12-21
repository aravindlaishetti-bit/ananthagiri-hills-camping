import { Clock3, UtensilsCrossed } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mealNote, meals } from "@/data/meals";

const dinner = meals.find((meal) => meal.id === "dinner");
const breakfast = meals.find((meal) => meal.id === "breakfast");

export function FoodSection() {
  return (
    <section id="food" className="section-pad bg-paper">
      <div className="container-page">
        <SectionHeading
          eyebrow="Food & dining"
          title={<>Good food after a full day outdoors.</>}
          description="Meals are part of the camping experience. Menus vary by date and package and are confirmed by the operator."
        />

        <div className="mt-12">
          {dinner ? (
            <Reveal>
              <div className="border border-ink/25 bg-paper p-6 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
                  <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink/55">
                      Evening dining
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
                      Dinner
                    </h3>
                  </div>
                  <p className="flex items-center gap-2 text-sm text-ink/70">
                    <Clock3 className="h-4 w-4" aria-hidden="true" />
                    {dinner.timing}
                  </p>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {dinner.menuOptions?.map((option) => (
                    <div key={option.id}>
                      <h4 className="mb-4 text-lg font-medium text-ink">
                        {option.name}
                      </h4>
                      <ul className="grid gap-3">
                        {option.items.map((item) => (
                          <li key={item} className="flex items-center gap-3 text-sm text-ink/75">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>

        {breakfast ? (
          <Reveal>
            <div className="mt-6 border border-ink/25 bg-paper p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink/60">
                    <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                    Morning dining
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
                    Breakfast
                  </h3>
                </div>
                <p className="flex items-center gap-2 text-sm text-ink/70">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                  {breakfast.timing}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {breakfast.items.map((item) => (
                  <span
                    key={item}
                    className="border border-ink/20 px-4 py-2 text-sm text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ) : null}

        <p className="mt-7 max-w-3xl text-xs leading-6 text-ink/60">
          {mealNote}
        </p>
      </div>
    </section>
  );
}
