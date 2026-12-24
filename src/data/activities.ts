import type { Activity } from "@/types";

export const includedActivities: Activity[] = [
  {
    id: "box-cricket",
    name: "Box Cricket",
    description: "A fun group game in the open air.",
    icon: "cricket",
    image: "/images/activities/outdoor-games.webp",
    imageAlt: "Guests enjoying outdoor games at the campsite",
    imageWidth: 1248,
    imageHeight: 832,
  },
  {
    id: "volleyball",
    name: "Volleyball",
    description: "Friendly matches on the campsite ground.",
    icon: "volleyball",
    image: "/images/gallery/campsite-moment-02.webp",
    imageAlt: "Outdoor activity at the Ananthagiri Hills campsite",
    imageWidth: 1200,
    imageHeight: 800,
  },
  {
    id: "rope-activities",
    name: "Rope Activities",
    description: "Balance and thrill on the campsite rope course.",
    icon: "rope",
    image: "/images/activities/rope-activities.webp",
    imageAlt: "Rope activity at Ananthagiri Hills",
    imageWidth: 1104,
    imageHeight: 1655,
  },
];

export const paidActivities: Activity[] = [
  {
    id: "atv-ride",
    name: "ATV Ride",
    description: "Four-wheel adventure ride.",
    icon: "atv",
    image: "/images/activities/adventure-ride.webp",
    imageAlt: "Adventure ride at the Ananthagiri Hills campsite",
    imageWidth: 1120,
    imageHeight: 1120,
  },
  {
    id: "dirt-bike",
    name: "Dirt Bike",
    description: "Two-wheel off-road adventure.",
    icon: "bike",
    image: "/images/gallery/campsite-moment-15.webp",
    imageAlt: "Outdoor adventure moment at the Ananthagiri Hills campsite",
    imageWidth: 640,
    imageHeight: 640,
  },
  {
    id: "paintball",
    name: "Paintball",
    description: "Team play in the outdoors.",
    icon: "paintball",
    image: "/images/gallery/campsite-moment-07.webp",
    imageAlt: "Outdoor adventure at Ananthagirihills Amazing Camping",
    imageWidth: 1200,
    imageHeight: 800,
  },
  {
    id: "archery",
    name: "Archery Shooting",
    description: "Target shooting experience.",
    icon: "archery",
    image: "/images/gallery/campsite-moment-20.webp",
    imageAlt: "Outdoor fun at the Ananthagiri Hills campsite",
    imageWidth: 1200,
    imageHeight: 800,
  },
];

export const activityEnquiryNote =
  "Paid activities are subject to availability and are charged separately.";
