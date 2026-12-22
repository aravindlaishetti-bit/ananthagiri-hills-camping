"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { business, mainNav } from "@/data/business";
import { whatsappLink } from "@/lib/whatsapp";

const topOffset = business.announcement.enabled ? "top-9" : "top-0";

const mobileNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Packages", href: "/packages" },
  { label: "Activities", href: "/activities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const sectionMap: Record<string, string> = {
  Home: "home",
  About: "about-campsite",
  Packages: "packages",
  Activities: "activities",
  Gallery: "gallery",
  Contact: "location",
};

const bookingMessage =
  "Hello Ananthagirihills Amazing Camping! I would like to book my camping. Please share availability and details.";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      if (pathname !== "/") return;

      if (window.scrollY < 100) {
        setActiveSection("Home");
        return;
      }

      let current = "Home";

      for (const [label, id] of Object.entries(sectionMap)) {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= 180) {
          current = label;
        }
      }

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const overlayMode = pathname === "/" && !scrolled;

  const headerClasses = [
    "fixed inset-x-0 z-50 border-b transition-all duration-300",
    topOffset,
    overlayMode
      ? "border-white/15 bg-transparent text-white"
      : "border-[#171717]/10 bg-white text-[#171717] shadow-[0_8px_25px_-20px_rgba(0,0,0,0.25)]",
  ].join(" ");

  const getHref = (label: string, href: string) => {
    if (pathname === "/" && sectionMap[label]) {
      return `/#${sectionMap[label]}`;
    }
    return href;
  };

  const isActive = (label: string, href: string) => {
    if (pathname === "/") return activeSection === label;

    return href === "/"
      ? pathname === "/"
      : pathname.startsWith(href);
  };

  return (
    <header className={headerClasses}>
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-3 lg:h-[5rem] lg:gap-8">
        <Link
          href="/"
          className={`min-w-0 font-display text-[0.8rem] font-medium leading-tight tracking-[-0.01em] sm:text-base lg:text-lg ${
            overlayMode ? "text-white" : "text-[#171717]"
          }`}
        >
          Ananthagirihills Amazing Camping
        </Link>

        <nav
          className="ml-auto hidden items-center gap-6 lg:flex xl:gap-8"
          aria-label="Primary navigation"
        >
          {mainNav.map((item) => {
            const active = isActive(item.label, item.href);

            return (
              <Link
                key={item.href}
                href={getHref(item.label, item.href)}
                className={`relative whitespace-nowrap py-2 text-[0.76rem] font-semibold tracking-[0.08em] transition-colors ${
                  overlayMode
                    ? "text-white/90 hover:text-white"
                    : "text-[#171717]/75 hover:text-[#171717]"
                }`}
                aria-current={active ? "location" : undefined}
              >
                {item.label}
                {active && (
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full ${
                      overlayMode ? "bg-white" : "bg-[#171717]"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={whatsappLink(bookingMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden min-h-[2.6rem] items-center border px-5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition-all sm:inline-flex ${
              overlayMode
                ? "border-white/70 text-white hover:bg-white hover:text-[#171717]"
                : "border-[#171717] bg-[#171717] text-white hover:bg-[#333333]"
            }`}
          >
            Book your camping
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className={`grid h-11 w-11 place-items-center border transition-colors lg:hidden ${
              overlayMode
                ? "border-white/70 text-white"
                : "border-[#171717]/30 bg-white text-[#171717]"
            }`}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`fixed inset-x-0 bottom-0 z-40 flex flex-col border-b border-[#171717]/10 bg-white px-6 pb-5 pt-2 text-[#171717] shadow-xl lg:hidden ${
            business.announcement.enabled ? "top-[6.25rem]" : "top-[4rem]"
          }`}
        >
          <div className="flex flex-1 flex-col justify-evenly">
            <div className="border-b border-[#171717]/10 py-4 font-display text-lg font-medium text-[#171717]">
              Ananthagirihills Amazing Camping
            </div>

            {mobileNav.map((item) => {
              const active = isActive(item.label, item.href);

              return (
                <Link
                  key={item.href}
                  href={getHref(item.label, item.href)}
                  onClick={() => setOpen(false)}
                  className={`border-b border-[#171717]/10 py-4 font-body text-lg font-semibold transition-colors ${
                    active
                      ? "text-[#171717] underline underline-offset-8"
                      : "text-[#171717]/70 hover:text-[#171717]"
                  }`}
                  aria-current={active ? "location" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <a
            href={whatsappLink(bookingMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex min-h-12 shrink-0 items-center justify-center border border-[#171717] bg-[#171717] px-5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-md transition-colors hover:bg-[#333333]"
            onClick={() => setOpen(false)}
          >
            Book Your Camping
          </a>
        </nav>
      )}
    </header>
  );
}
