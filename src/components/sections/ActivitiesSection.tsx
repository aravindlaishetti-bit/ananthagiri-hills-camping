import type { Activity } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  activityEnquiryNote,
  includedActivities,
  paidActivities,
} from "@/data/activities";

function ActivityCard({
  activity,
  number,
}: {
  activity: Activity;
  number: string;
}) {
  return (
    <article className="flex min-h-[150px] flex-col justify-between border border-ink/15 bg-white p-6 transition-all duration-300 hover:border-ink/50 hover:shadow-sm sm:p-7">
      <div>
        <span className="text-xs font-medium tracking-[0.16em] text-ink/40">
          {number}
        </span>
        <h4 className="mt-4 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {activity.name}
        </h4>
        <p className="mt-3 max-w-md text-sm leading-7 text-ink/65">
          {activity.description}
        </p>
      </div>
    </article>
  );
}

export function ActivitiesSection() {
  return (
    <section id="activities" className="section-pad bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Activities & adventures"
          title={<>Play, explore and push your limits.</>}
          description="Discover the activities included with your camping stay and additional adventures available on enquiry."
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <div className="mb-7 border-b border-ink/15 pb-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
                Included
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Included with Lake View Camping
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/60">
                Enjoy these activities as part of your Lake View Camping stay. Check inclusions for your selected package.
              </p>
            </div>

            <div className="grid gap-4">
              {includedActivities.map((activity, index) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  number={String(index + 1).padStart(2, "0")}
                />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mb-7 border-b border-ink/15 pb-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
                Paid extra
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Not included in the package
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/60">
                Add more adventure to your stay with these separately available experiences.
              </p>
            </div>

            <div className="grid gap-4">
              {paidActivities.map((activity, index) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  number={String(index + 1).padStart(2, "0")}
                />
              ))}
            </div>

            <p className="mt-6 border-l-2 border-ink/30 pl-4 text-sm leading-7 text-ink/60">
              {activityEnquiryNote}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
