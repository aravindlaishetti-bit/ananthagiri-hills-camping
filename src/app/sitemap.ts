import type { MetadataRoute } from "next";
import { business } from "@/data/business";

const paths = [
  "/",
  "/about",
  "/packages",
  "/activities",
  "/food",
  "/gallery",
  "/experience",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/booking-policy",
  "/safety",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return paths.map((path) => ({
    url: new URL(path, business.siteUrl).toString(),
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/packages" || path === "/contact" ? 0.8 : 0.6,
  }));
}

