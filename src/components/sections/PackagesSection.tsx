"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MessageCircle,
  PlayCircle,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { campingPackages, formatInr } from "@/data/packages";
import { packageWhatsappLink } from "@/lib/whatsapp";
import type { CampingPackage } from "@/types";

function PriceBlock({ item, featured = false }: { item: CampingPackage; featured?: boolean }) {
  const hasAdultChild =
    item.priceOptions?.some((p) => p.label.toLowerCase() === "adult") &&
    item.priceOptions?.some((p) => p.label.toLowerCase() === "child");

  if (hasAdultChild && item.priceOptions) {
    const adult = item.priceOptions.find((p) => p.label.toLowerCase() === "adult");
    const child = item.priceOptions.find((p) => p.label.toLowerCase() === "child");
    return (
      <div className={featured ? "text-left sm:text-right" : "text-right"}>
        <div className="space-y-1.5">
          <p className={`font-display ${featured ? "text-3xl sm:text-4xl" : "text-2xl"} leading-none text-[#171717]`}>
            {formatInr(adult?.price ?? item.price)}
            <span className="ml-2 font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-[#171717]/55">
              Adult
            </span>
          </p>
          <p className="text-sm font-medium text-[#171717]/75">
            {formatInr(child?.price ?? 0)}
            <span className="ml-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#171717]/50">
              Child
            </span>
          </p>
        </div>
        <p className="mt-2 text-[9px] uppercase tracking-widest text-[#171717]/50">Per person / per child</p>
      </div>
    );
  }

  return (
    <div className={featured ? "text-left sm:text-right" : "text-right"}>
      <p className={`font-display ${featured ? "text-4xl sm:text-5xl" : "text-2xl"} leading-none text-[#171717]`}>
        {formatInr(item.price)}
      </p>
      <p className="mt-2 text-[9px] uppercase tracking-widest text-[#171717]/55">
        {item.priceLabel ?? "Per person"}
      </p>
    </div>
  );
}

function FeaturePills({ items, limit }: { items: string[]; limit?: number }) {
  const visible = typeof limit === "number" ? items.slice(0, limit) : items;
  return (
    <div className="flex flex-wrap gap-2">
      {visible.map((feature) => (
        <span
          key={feature}
          className="border border-[#171717]/12 bg-white/70 px-3 py-2 text-[10px] font-medium tracking-[0.01em] text-[#171717]/72"
        >
          {feature}
        </span>
      ))}
    </div>
  );
}

function PackageDetailModal({
  item,
  onClose,
}: {
  item: CampingPackage;
  onClose: () => void;
}) {
  const gallery = item.gallery?.length ? item.gallery : [{ src: item.image, alt: item.imageAlt, width: item.imageWidth, height: item.imageHeight }];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = gallery[Math.min(activeIndex, gallery.length - 1)];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#171717]/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} details`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto border border-[#171717]/10 bg-[#FCFAF6] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#171717]/10 bg-[#FCFAF6]/96 px-4 py-3 backdrop-blur sm:px-6">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A5C2E]">
              {item.dateLabel ?? "Package details"}
            </p>
            <h3 className="mt-1 truncate font-display text-2xl font-medium text-[#171717] sm:text-3xl">
              {item.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:bg-[#171717] hover:text-white"
            aria-label="Close package details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="border-b border-[#171717]/10 p-4 sm:p-6 lg:border-b-0 lg:border-r">
            <div className={`relative aspect-[4/3] overflow-hidden ${
              item.id === "new-year" || item.id === "new-year-grand" ? "bg-[#EFE8DD]" : "bg-[#171717]/5"
            }`}>
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className={
                  item.id === "new-year" || item.id === "new-year-grand"
                    ? "object-contain object-center"
                    : "object-cover"
                }
                priority
              />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                {item.badge ? (
                  <span className="bg-[#171717] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#F6E7C8]">
                    {item.badge}
                  </span>
                ) : null}
                {item.offerLabel ? (
                  <span className="border border-[#D8C39A]/60 bg-[#FBF6EC]/95 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#6C4E1E]">
                    {item.offerLabel}
                  </span>
                ) : null}
              </div>
            </div>

            {gallery.length > 1 ? (
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
                {gallery.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`relative aspect-square overflow-hidden border transition ${
                      index === activeIndex
                        ? "border-[#171717] ring-1 ring-[#171717]"
                        : "border-[#171717]/10 opacity-80 hover:opacity-100"
                    }`}
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={index === activeIndex}
                  >
                    <Image src={image.src} alt={image.alt} fill sizes="120px" className="object-cover" />
                  </button>
                ))}
              </div>
            ) : null}

            {item.video ? (
              <div className="mt-6 border border-[#171717]/10 bg-white p-3 sm:p-4">
                <div className="mb-3 flex items-center gap-2 text-[#171717]">
                  <PlayCircle className="h-4 w-4 text-[#7A5C2E]" aria-hidden="true" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/60">
                    Package Video
                  </p>
                </div>
                <div className="overflow-hidden bg-[#171717]">
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    poster={item.video.poster}
                    className="aspect-video w-full"
                  >
                    <source src={item.video.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <p className="mt-3 text-xs text-[#171717]/55">{item.video.title}</p>
              </div>
            ) : null}
          </div>

          <div className="p-4 sm:p-6">
            <div className="border border-[#D8C39A]/45 bg-[linear-gradient(180deg,#FBF7F0_0%,#FFFFFF_100%)] p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A5C2E]">
                    {item.offerLabel ?? "Package overview"}
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-[#171717]/72">{item.description}</p>
                </div>
                <PriceBlock item={item} featured={item.featured} />
              </div>

              {item.urgencyLabel ? (
                <div className="mt-5 border border-[#7A5C2E]/20 bg-[#7A5C2E]/[0.06] px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6C4E1E]">
                    {item.urgencyLabel}
                  </p>
                  <p className="mt-1 text-xs text-[#171717]/60">Limited slots available. Book early to secure your spot.</p>
                </div>
              ) : null}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="border border-[#171717]/10 bg-white p-4">
                <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717]/50">
                  <Clock3 className="h-4 w-4 text-[#7A5C2E]" /> Timing
                </p>
                <p className="mt-2 text-sm font-medium text-[#171717]">{item.duration}</p>
                {item.checkIn && item.checkOut ? (
                  <p className="mt-1 text-xs text-[#171717]/55">Check-in {item.checkIn} · Check-out {item.checkOut}</p>
                ) : null}
              </div>
              <div className="border border-[#171717]/10 bg-white p-4">
                <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717]/50">
                  <Users className="h-4 w-4 text-[#7A5C2E]" /> Group capacity
                </p>
                <p className="mt-2 text-sm font-medium text-[#171717]">{item.groupSize}</p>
                {item.dateLabel ? <p className="mt-1 text-xs text-[#171717]/55">{item.dateLabel}</p> : null}
              </div>
            </div>

            <div className="mt-5 border border-[#171717]/10 bg-white p-4">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717]/50">
                <CalendarDays className="h-4 w-4 text-[#7A5C2E]" /> Experience
              </p>
              <p className="mt-2 text-sm leading-7 text-[#171717]/75">
                {item.experienceLabel ?? item.description}
              </p>
              {item.detailHighlights?.length ? (
                <ul className="mt-4 space-y-2">
                  {item.detailHighlights.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-[#171717]/72">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5C2E]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.childPriceNote ? (
                <p className="mt-4 text-xs leading-6 text-[#171717]/55">{item.childPriceNote}</p>
              ) : null}
            </div>

            {item.included.length > 0 ? (
              <div className="mt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717]/50">Inclusions</p>
                <div className="mt-3">
                  <FeaturePills items={item.included} />
                </div>
              </div>
            ) : null}

            {item.menuSections?.length ? (
              <div className="mt-6 border-t border-[#171717]/10 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A5C2E]">New Year Food Menu</p>
                <p className="mt-2 text-sm text-[#171717]/60">A festive spread curated for your lakeside New Year celebration.</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {item.menuSections.map((section) => (
                    <div
                      key={section.title}
                      className={`border border-[#171717]/10 bg-white p-4 ${section.title === "Veg Starters" ? "sm:col-span-2" : ""}`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#171717]/8 pb-3">
                        <h4 className="font-display text-xl text-[#171717]">{section.title}</h4>
                        {section.timing ? (
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A5C2E]">
                            {section.timing}
                          </span>
                        ) : null}
                      </div>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {section.items.map((foodItem) => (
                          <li key={foodItem} className="flex items-start gap-2 text-sm text-[#171717]/72">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A76A]" aria-hidden="true" />
                            <span>{foodItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-6 border-t border-[#171717]/10 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717]/50">Food / inclusions note</p>
                <p className="mt-2 text-sm leading-7 text-[#171717]/68">{item.food}</p>
                {item.priceOptions?.length ? (
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {item.priceOptions.map((option) => (
                      <div key={option.label} className="border border-[#171717]/10 bg-[#FAFAF8] px-4 py-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#171717]/45">{option.label}</p>
                        <p className="mt-1 font-display text-2xl text-[#171717]">
                          {formatInr(option.price)}
                          <span className="ml-2 font-body text-[10px] uppercase tracking-[0.12em] text-[#171717]/50">{option.unit}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            )}

            <a
              href={packageWhatsappLink(item.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-13 w-full items-center justify-center gap-2 bg-[#171717] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#333333]"
            >
              <MessageCircle className="h-4 w-4" />
              Book on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-3 text-[11px] leading-6 text-[#171717]/50">
              Enquiry opens WhatsApp with package details. Final availability and booking confirmation are shared by the Ananthagirihills Amazing Camping team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedNewYearCard({
  item,
  onOpen,
}: {
  item: CampingPackage;
  onOpen: (item: CampingPackage) => void;
}) {
  const useContainImage = item.id === "new-year" || item.id === "new-year-grand";

  return (
    <Reveal className="xl:col-span-3">
      <article className="relative overflow-hidden border border-[#D8C39A]/50 bg-[linear-gradient(135deg,#FCF8F1_0%,#FFFFFF_38%,#F8F2E8_100%)] shadow-[0_18px_50px_-30px_rgba(23,23,23,0.35)]">
        <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#8A6A2F_0%,#D8C39A_35%,#F4E7C7_50%,#D8C39A_65%,#8A6A2F_100%)]" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#D8C39A]/10 blur-2xl" />
        <div className="pointer-events-none absolute -left-8 bottom-10 h-28 w-28 rounded-full bg-[#D8C39A]/10 blur-2xl" />

        <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
          <button
            type="button"
            onClick={() => onOpen(item)}
            className={`group relative min-h-[320px] overflow-hidden text-left sm:min-h-[420px] ${
              useContainImage ? "bg-[#EFE8DD]" : "bg-[#171717]/5"
            }`}
            aria-label={`Open ${item.name} details`}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 55vw"
              className={
                useContainImage
                  ? "object-contain object-center transition-transform duration-700 group-hover:scale-[1.01]"
                  : "object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              }
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            <div className="absolute left-4 top-4 flex flex-wrap gap-2 sm:left-6 sm:top-6">
              <span className="bg-[#171717] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6E7C8] shadow-sm">
                {item.badge}
              </span>
              <span className="border border-white/35 bg-white/90 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#171717] backdrop-blur-sm">
                {item.offerLabel}
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 sm:bottom-6 sm:left-6 sm:right-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/80">New Year 2027</p>
                <p className="mt-2 max-w-sm font-display text-2xl leading-tight text-white sm:text-3xl">
                  Welcome 2027 by the Lake!
                </p>
              </div>
              <span className="hidden border border-white/40 bg-black/20 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:inline-flex">
                View details
              </span>
            </div>
          </button>

          <div className="relative p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7A5C2E]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Featured New Year Experience
                </p>
                <h3 className="mt-4 font-display text-3xl font-medium leading-tight tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
                  {item.name}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#171717]/70 sm:text-base">
                  {item.description}
                </p>
              </div>
              <PriceBlock item={item} featured />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="border border-[#171717]/10 bg-white/75 p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#171717]/45">Date</p>
                <p className="mt-2 text-sm font-semibold text-[#171717]">{item.dateLabel}</p>
              </div>
              <div className="border border-[#171717]/10 bg-white/75 p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#171717]/45">Timing</p>
                <p className="mt-2 text-sm font-semibold text-[#171717]">{item.duration}</p>
              </div>
              <div className="border border-[#171717]/10 bg-white/75 p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#171717]/45">Experience</p>
                <p className="mt-2 text-sm font-semibold text-[#171717]">Tent stay & lakeside camping</p>
              </div>
            </div>

            <div className="mt-5 border border-[#7A5C2E]/20 bg-[#7A5C2E]/[0.06] px-4 py-4 sm:px-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6C4E1E]">
                {item.urgencyLabel}
              </p>
              <p className="mt-2 text-sm text-[#171717]/70">
                Limited Slots Available – Grab Your Spot Fast!
              </p>
            </div>

            <div className="mt-5">
              <FeaturePills items={item.included} />
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={packageWhatsappLink(item.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-2 bg-[#171717] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#333333]"
              >
                <MessageCircle className="h-4 w-4" />
                Book New Year on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpen(item)}
                className="inline-flex min-h-13 items-center justify-center gap-2 border border-[#171717]/25 bg-white/70 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-white"
              >
                View package details
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-[11px] leading-6 text-[#171717]/50">
              Includes gallery, New Year video, full food menu and WhatsApp enquiry. Child pricing available on enquiry.
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function StandardPackageCard({
  item,
  index,
  onOpen,
}: {
  item: CampingPackage;
  index: number;
  onOpen: (item: CampingPackage) => void;
}) {
  const useContainImage = item.id === "new-year" || item.id === "new-year-grand";

  return (
    <Reveal delay={index * 0.08}>
      <article className="group flex h-full flex-col bg-white">
        <button
          type="button"
          onClick={() => onOpen(item)}
          className={`relative aspect-[16/10] overflow-hidden text-left ${
            useContainImage ? "bg-[#EFE8DD]" : "bg-[#171717]/5"
          }`}
          aria-label={`Open ${item.name} details`}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className={
              useContainImage
                ? "object-contain object-center transition-transform duration-700 group-hover:scale-[1.01]"
                : "object-cover transition-transform duration-700 group-hover:scale-105"
            }
          />
          {item.badge ? (
            <span className="absolute left-4 top-4 bg-white px-4 py-2 text-[9px] font-bold uppercase tracking-widest text-[#171717]">
              {item.badge}
            </span>
          ) : null}
        </button>

        <div className="flex flex-1 flex-col border border-t-0 border-[#171717]/15 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-medium leading-snug text-[#171717] sm:text-2xl">
                {item.name}
              </h3>
              {item.dateLabel ? (
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A5C2E]">{item.dateLabel}</p>
              ) : null}
            </div>
            <PriceBlock item={item} />
          </div>

          <p className="mt-4 text-sm leading-7 text-[#171717]/65">{item.description}</p>

          <div className="mt-5 space-y-3 border-y border-[#171717]/10 py-4">
            <div className="flex items-center gap-2 text-xs text-[#171717]/75">
              <Clock3 className="h-4 w-4 shrink-0" />
              <span>{item.duration}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#171717]/75">
              <Users className="h-4 w-4 shrink-0" />
              <span>Group size: {item.groupSize}</span>
            </div>
          </div>

          {item.included.length > 0 && (
            <div className="mt-4">
              <FeaturePills items={item.included} limit={3} />
            </div>
          )}

          <div className="mt-auto grid gap-3 pt-7">
            <button
              type="button"
              onClick={() => onOpen(item)}
              className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#171717]/20 px-5 text-xs font-semibold uppercase tracking-widest text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-white"
            >
              View details
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={packageWhatsappLink(item.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#171717] px-5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#333333]"
            >
              <MessageCircle className="h-4 w-4" />
              Book on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function PackagesSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedPackage = useMemo(
    () => campingPackages.find((item) => item.id === selectedId) ?? null,
    [selectedId],
  );
  const featured = campingPackages.find((item) => item.featured) ?? campingPackages[0];
  const others = campingPackages.filter((item) => item.id !== featured.id);

  return (
    <section id="packages" className="section-pad bg-white">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#171717]/55">
              FIND YOUR ESCAPE
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-tight tracking-tight text-[#171717] sm:text-5xl">
              Choose your camping experience.
            </h2>
            <p className="mt-4 text-sm text-[#171717]/60">
              Compare Ananthagiri Hills camping packages and prices — from Lake View camping with activities and meals to relaxed tent stays and New Year lakeside celebration.
            </p>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#171717] underline underline-offset-8"
          >
            Explore packages <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <FeaturedNewYearCard item={featured} onOpen={(item) => setSelectedId(item.id)} />
          {others.map((item, index) => (
            <StandardPackageCard
              key={item.id}
              item={item}
              index={index + 1}
              onOpen={(selected) => setSelectedId(selected.id)}
            />
          ))}
        </div>
      </div>

      {selectedPackage ? (
        <PackageDetailModal item={selectedPackage} onClose={() => setSelectedId(null)} />
      ) : null}
    </section>
  );
}
