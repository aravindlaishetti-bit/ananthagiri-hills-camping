import { Star } from "lucide-react";
import { guestReviews } from "@/data/camper-stories";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function GoogleMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.71 4.71 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.76 0 5.08-.91 6.76-2.46l-3.3-2.56c-.92.62-2.1.98-3.46.98-2.66 0-4.91-1.8-5.72-4.21H2.88v2.64A9.996 9.996 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.28 13.75A6 6 0 0 1 5.96 12c0-.61.11-1.2.32-1.75V7.61H2.88A9.996 9.996 0 0 0 2 12c0 1.61.39 3.14 1.08 4.39l3.2-2.64Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.96c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.9 14.75 2 12 2A9.996 9.996 0 0 0 2.88 7.61l3.4 2.64c.81-2.41 3.06-4.29 5.72-4.29Z"
      />
    </svg>
  );
}

function StarRating({ rating }: { rating?: number }) {
  const hasRating = typeof rating === "number";

  return (
    <div
      className="flex items-center gap-1 text-[#D49A24]"
      aria-label={hasRating ? `Rated ${rating} out of 5 stars` : "Rating not available"}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`h-4 w-4 ${
            hasRating && index < rating ? "fill-current" : "fill-transparent text-[#171717]/15"
          }`}
          aria-hidden="true"
        />
      ))}
      {!hasRating ? (
        <span className="ml-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#171717]/40">
          Rating not shown
        </span>
      ) : null}
    </div>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function GuestReviews() {
  const ratings = guestReviews
    .map((review) => review.rating)
    .filter((rating): rating is number => typeof rating === "number");
  const averageRating =
    ratings.length > 0
      ? (ratings.reduce((total, rating) => total + rating, 0) / ratings.length).toFixed(1)
      : null;
  const hasReviews = guestReviews.length > 0;

  return (
    <section id="guest-reviews" className="section-pad overflow-hidden bg-white text-[#171717]">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <SectionHeading
            eyebrow="Google Reviews"
            title="Loved by Our Guests"
            description="Real experiences and memories from our guests."
          />

          <div className="border border-[#171717]/10 bg-[#FAFAF8] p-5 sm:p-6 lg:min-w-[280px]">
            <div className="flex items-center gap-2">
              <GoogleMark />
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/55">
                Google Reviews
              </p>
            </div>

            <div className="mt-4 flex items-end gap-3">
              <p className="font-display text-4xl leading-none text-[#171717]">
                {averageRating ?? "—"}
              </p>
              <div className="pb-1">
                <StarRating rating={averageRating ? Math.round(Number(averageRating)) : undefined} />
                <p className="mt-2 text-xs leading-5 text-[#171717]/60">
                  {hasReviews
                    ? `Based on ${guestReviews.length} published guest ${guestReviews.length === 1 ? "review" : "reviews"}${ratings.length !== guestReviews.length ? " (ratings shown where verified)" : ""}`
                    : "Verified Google reviews will appear here"}
                </p>
              </div>
            </div>

            <p className="mt-5 text-[11px] leading-6 text-[#171717]/50">
              Direct Google review link can be added when a verified URL is available.
            </p>
          </div>
        </div>

        {hasReviews ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {guestReviews.map((review, index) => (
              <Reveal key={review.id} delay={index * 0.06} className="h-full">
                <article className="flex h-full flex-col border border-[#171717]/10 bg-white p-6 shadow-[0_10px_30px_-24px_rgba(23,23,23,0.35)] transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#171717]/10 bg-[#F6F6F3] text-sm font-semibold text-[#171717]">
                        {getInitials(review.name)}
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-[#171717]">{review.name}</h3>
                        <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#171717]/45">
                          {review.date ?? "Date not available"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#171717]/45">
                      <GoogleMark />
                      <span>Google</span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <StarRating rating={review.rating} />
                  </div>

                  <blockquote className="mt-4 flex-1 text-sm leading-7 text-[#171717]/72">
                    “{review.review}”
                  </blockquote>

                  <p className="mt-6 border-t border-[#171717]/10 pt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#171717]/45">
                    {review.source}
                  </p>
                </article>
              </Reveal>
            ))}

            <Reveal delay={guestReviews.length * 0.06} className="h-full">
              <div className="flex h-full flex-col justify-between border border-dashed border-[#171717]/20 bg-[#FAFAF8] p-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/50">
                    More reviews coming soon
                  </p>
                  <h3 className="mt-4 font-display text-2xl leading-tight text-[#171717]">
                    Genuine guest feedback, added as it’s verified.
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#171717]/65">
                    This section is ready for additional real Google reviews, including reviewer
                    names, ratings, dates, and review text.
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#171717]/55">
                  <GoogleMark />
                  <span>Verified reviews only</span>
                </div>
              </div>
            </Reveal>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="border border-dashed border-[#171717]/15 bg-[#FAFAF8] p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-[#171717]/6" />
                  <div className="space-y-2">
                    <div className="h-3 w-28 bg-[#171717]/8" />
                    <div className="h-2.5 w-20 bg-[#171717]/6" />
                  </div>
                </div>
                <div className="mt-5 h-3 w-24 bg-[#171717]/8" />
                <div className="mt-5 space-y-2">
                  <div className="h-2.5 w-full bg-[#171717]/6" />
                  <div className="h-2.5 w-full bg-[#171717]/6" />
                  <div className="h-2.5 w-4/5 bg-[#171717]/6" />
                </div>
                <p className="mt-6 text-xs leading-6 text-[#171717]/50">
                  Genuine Google review placeholder. Add verified guest name, rating, date, and
                  review text here.
                </p>
              </div>
            ))}
          </div>
        )}

        <p className="mt-6 text-[11px] leading-6 text-[#171717]/45">
          Only verified guest feedback is shown. No ratings or testimonials are fabricated.
        </p>
      </div>
    </section>
  );
}
