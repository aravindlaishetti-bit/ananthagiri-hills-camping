import type { Activity } from "@/types";

export const includedActivities: Activity[] = [
  {
    id: "box-cricket",
    name: "Box Cricket",
    description: "A fun group game in the outdoors, perfect for warming up the evening.",
    icon: "cricket",
  },
  {
    id: "volleyball",
    name: "Volleyball",
    description: "Friendly matches and team play in the open campsite area.",
    icon: "volleyball",
    image: "/images/activities/outdoor-games.webp",
    imageAlt: "Guests enjoying outdoor games at the campsite",
    imageWidth: 1248,
    imageHeight: 832,
  },
  {
    id: "rope-activities",
    name: "Rope Activities",
    description: "Balance, courage and plenty of laughter on the campsite rope course.",
    icon: "rope",
    image: "/images/activities/rope-activities.webp",
    imageAlt: "Rope adventure activity at Ananthagiri Hills",
    imageWidth: 1104,
    imageHeight: 1655,
  },
];

export const paidActivities: Activity[] = [
  {
    id: "atv-ride",
    name: "ATV Ride",
    description: "A separate paid adventure experience, subject to operator availability and weather.",
    icon: "atv",
    image: "/images/activities/adventure-ride.webp",
    imageAlt: "Adventure ride activity at the campsite",
    imageWidth: 1120,
    imageHeight: 1120,
  },
  {
    id: "dirt-bike",
    name: "Dirt Bike",
    description: "A separate paid adventure experience for thrill seekers.",
    icon: "bike",
  },
  {
    id: "paintball",
    name: "Paintball",
    description: "Available as a paid extra on enquiry. Confirm availability with the team.",
    icon: "paintball",
  },
  {
    id: "archery",
    name: "Archery Shooting",
    description: "Available as a paid extra on enquiry. Confirm availability with the team.",
    icon: "archery",
  },
];

export const activityEnquiryNote =
  "Paid activities are not included in the normal camping package. Prices and availability are shared directly by the campsite team.";

