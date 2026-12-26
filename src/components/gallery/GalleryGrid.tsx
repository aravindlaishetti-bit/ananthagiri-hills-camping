"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { galleryCategories, galleryItems } from "@/data/gallery";

export function GalleryGrid() {
  const [category, setCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const filtered = useMemo(
    () => category === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === category),
    [category],
  );

  const close = useCallback(() => setActiveIndex(null), []);

  const next = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % filtered.length,
    );
  }, [filtered.length]);

  const previous = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + filtered.length) % filtered.length,
    );
  }, [filtered.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, next, previous]);

  const active = activeIndex === null ? null : filtered[activeIndex] ?? null;

  return (
    <>
      <div
        className="flex flex-wrap gap-2 sm:gap-2.5"
        role="group"
        aria-label="Filter gallery by category"
      >
        {galleryCategories.map((item) => {
          const selected = category === item;

          return (
            <button
              key={item}
              type="button"
              onClick={() => {
                setCategory(item);
                setActiveIndex(null);
              }}
              aria-pressed={selected}
              className={`inline-flex min-h-10 items-center justify-center rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                selected
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/25 bg-paper text-ink hover:border-ink hover:bg-ink hover:text-paper"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
        {filtered.map((item, index) => {
          const caption = (
            <div className="flex min-h-12 items-center justify-between gap-3 px-3 py-3 sm:px-4">
              <p className="text-xs font-medium leading-relaxed text-ink sm:text-sm">
                {item.caption}
              </p>
              <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/45">
                {item.category}
              </span>
            </div>
          );

          if (!item.src) {
            return (
              <div
                key={item.id}
                className="mb-4 block w-full break-inside-avoid border border-ink/10 bg-white text-left"
              >
                {caption}
              </div>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group mb-4 block w-full break-inside-avoid overflow-hidden border border-ink/10 bg-white text-left transition-shadow duration-300 hover:shadow-lg"
              aria-label={`View larger image: ${item.caption}`}
            >
              <div className="relative w-full overflow-hidden bg-white">
                <Image
                  src={item.src}
                  alt={item.alt ?? ""}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                  className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />

                <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center border border-ink/20 bg-white text-ink opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              {caption}
            </button>
          );
        })}
      </div>

      {active?.src ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={close}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center border border-white/30 bg-black text-white transition-colors hover:bg-white hover:text-black sm:right-7 sm:top-7"
            aria-label="Close image viewer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  previous();
                }}
                className="absolute left-2 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center border border-white/30 bg-black text-white transition-colors hover:bg-white hover:text-black sm:left-7"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  next();
                }}
                className="absolute right-2 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center border border-white/30 bg-black text-white transition-colors hover:bg-white hover:text-black sm:right-7"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="flex max-h-full w-full max-w-6xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex max-h-[78vh] min-h-0 w-full items-center justify-center">
              <Image
                src={active.src}
                alt={active.alt ?? ""}
                width={active.width}
                height={active.height}
                sizes="100vw"
                className="max-h-[78vh] w-auto max-w-full object-contain"
                priority
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-white">
              <p className="text-sm font-medium sm:text-base">
                {active.caption}
              </p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/60">
                {active.category}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
