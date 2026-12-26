export type PackageId = "normal" | "new-year" | "new-year-grand" | "budget" | "premium";

export interface PackagePriceOption {
  label: string;
  price: number;
  unit: string;
  note?: string;
}

export interface PackageMenuSection {
  title: string;
  timing?: string;
  items: string[];
}

export interface PackageMediaImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface PackageMediaVideo {
  src: string;
  poster: string;
  title: string;
}

export interface CampingPackage {
  id: PackageId;
  name: string;
  /** Primary/display price (adult per-person price). */
  price: number;
  priceLabel?: string;
  priceOptions?: PackagePriceOption[];
  childPriceNote?: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  duration: string;
  groupSize: string;
  included: string[];
  food: string;
  checkIn?: string;
  checkOut?: string;
  badge?: string;
  offerLabel?: string;
  urgencyLabel?: string;
  featured?: boolean;
  dateLabel?: string;
  experienceLabel?: string;
  detailHighlights?: string[];
  gallery?: PackageMediaImage[];
  video?: PackageMediaVideo;
  menuSections?: PackageMenuSection[];
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  icon: "cricket" | "volleyball" | "rope" | "atv" | "bike" | "paintball" | "archery";
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export interface MenuOption {
  id: string;
  name: string;
  items: string[];
}

export interface Meal {
  id: string;
  name: string;
  timing: string;
  items: string[];
  menuOptions?: MenuOption[];
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  note?: string;
}

export interface ItineraryStop {
  time: string;
  title: string;
  detail?: string;
}

export interface ItineraryDay {
  id: string;
  label: string;
  stops: ItineraryStop[];
}

export interface GalleryItem {
  id: string;
  /** Omitted for text-only cards that have no image. */
  src?: string;
  alt?: string;
  caption: string;
  category:
    | "Lakeview Camping"
    | "Tents"
    | "Nature"
    | "Adventure"
    | "Food"
    | "Bonfire"
    | "Guest Experiences" | "Camping Moments";
  width?: number;
  height?: number;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  poster: string;
  posterAlt: string;
  posterWidth: number;
  posterHeight: number;
  sources: { src: string; type: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
}




