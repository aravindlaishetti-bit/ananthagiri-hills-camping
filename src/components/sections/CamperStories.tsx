import { camperStories } from "@/data/camper-stories";

function ReviewTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="camper-stories-track-group" aria-hidden={duplicate}>
      {camperStories.map((story) => (
        <article
          key={`${duplicate ? "copy-" : ""}${story.id}`}
          className="camper-story-card"
        >
          <div
            className="text-sm tracking-[0.12em] text-[#D49A24]"
            aria-label="Rated 5 out of 5 stars"
          >
            ★★★★★
          </div>

          <blockquote className="mt-3 text-sm leading-6 text-[#171717]/75">
            “{story.review}”
          </blockquote>

          <div className="mt-4 border-t border-[#171717]/10 pt-3">
            <h3 className="text-sm font-semibold">{story.name}</h3>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#171717]/50">
              {story.source}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function CamperStories() {
  return (
    <section
      id="camper-stories"
      className="section-pad overflow-hidden bg-white text-[#171717]"
    >
      <div className="container-page">
        <div className="mx-auto mb-9 max-w-3xl text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#171717]/55 sm:text-xs">
            Camper Stories · Real Experiences
          </p>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            What Our Happy Campers Say About Us!
          </h2>
        </div>
      </div>

      <div className="camper-stories-marquee">
        <div className="camper-stories-track">
          <ReviewTrack />
          <ReviewTrack duplicate />
        </div>
      </div>

      <p className="mt-5 text-center text-[10px] uppercase tracking-[0.16em] text-[#171717]/40">
        Real memories · Happy campers
      </p>
    </section>
  );
}
