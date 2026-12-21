export type PackageId = "normal" | "new-year" | "new-year-grand" | "budget" | "premium";

export interface CampingPackage {
  id: PackageId;
  name: string;
  price: number;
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
  detail: string;
}

export interface ItineraryDay {
  id: string;
  label: string;
  stops: ItineraryStop[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category:
    | "Lakeview Camping"
    | "Tents"
    | "Nature"
    | "Adventure"
    | "Food"
    | "Bonfire"
    | "Guest Experiences" | "Camping Moments";
  width: number;
  height: number;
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




