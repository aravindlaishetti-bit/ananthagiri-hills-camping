import type { MetadataRoute } from "next";
import { business } from "@/data/business";

// Update this date when page content changes so <lastmod> reflects real updates.
const lastContentUpdate = new Date("2026-12-24T00:00:00+05:30");

const paths = [
  "/",
  "/packages",
  "/about",
  "/activities",
  "/gallery",
  "/contact",
  "/faq",
  "/privacy",
  "/terms",
  "/booking-policy",
  "/safety",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: new URL(path, business.siteUrl).toString(),
    lastModified: lastContentUpdate,
    changeFrequency:
      path === "/" || path === "/packages" || path === "/activities"
        ? "weekly"
        : "monthly",
    priority:
      path === "/"
        ? 1
        : path === "/packages" || path === "/activities" || path === "/contact" || path === "/faq"
          ? 0.8
          : path === "/about" || path === "/gallery"
            ? 0.7
            : 0.5,
  }));
}
