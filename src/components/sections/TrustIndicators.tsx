const indicators = [
  { number: "01", title: "Nature escapes", detail: "Ananthagiri Hills" },
  { number: "02", title: "Tent camping", detail: "Outdoor stays" },
  { number: "03", title: "Bonfire nights", detail: "Evenings under the stars" },
  { number: "04", title: "Delicious meals", detail: "Hi-tea, dinner & breakfast" },
  { number: "05", title: "Direct booking", detail: "WhatsApp enquiries" },
];

export function TrustIndicators() {
  return (
    <section aria-label="Campsite highlights" className="border-y border-ink/15 bg-cream text-ink">
      <div className="container-page grid gap-7 py-9 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:py-11">
        {indicators.map((item, index) => (
          <div
            key={item.number}
            className={`flex gap-4 lg:px-5 ${
              index > 0 ? "lg:border-l lg:border-ink/15" : "lg:pl-0"
            }`}
          >
            <span className="font-display text-sm italic text-ink/40">
              {item.number}
            </span>
            <div>
              <h2 className="font-body text-sm font-semibold tracking-tight text-ink">
                {item.title}
              </h2>
              <p className="mt-1 text-xs leading-5 text-ink/55">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}



