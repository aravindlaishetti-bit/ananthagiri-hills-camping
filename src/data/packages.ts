import type { CampingPackage, PackageId } from "@/types";

export const campingPackages: CampingPackage[] = [
  {
    id: "new-year",
    name: "New Year Lakeside Camping",
    price: 2599,
    description:
      "Welcome 2027 with a lakeside camping experience surrounded by the beautiful nature of Ananthagiri Hills.",
    image: "/images/camping/new-year-camping.webp",
    imageAlt: "New Year camping experience at Ananthagiri Hills",
    imageWidth: 640,
    imageHeight: 640,
    duration: "3:00 PM – 11:00 AM",
    groupSize: "100 people",
    included: ["Tent stay", "New Year camping experience"],
    food: "Confirm meal inclusions and menu with the campsite team.",
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    badge: "New Year 2027",
  },
  {
    id: "new-year-grand",
    name: "New Year Ananthagiri Hills Package",
    price: 2800,
    description:
      "Celebrate New Year with camping, bonfire, buffet meals and scenic hill views.",
    image: "/images/camping/lakeview-nature.webp",
    imageAlt: "Nature and camping at Ananthagiri Hills",
    imageWidth: 1248,
    imageHeight: 832,
    duration: "2:30 PM – 11:00 AM",
    groupSize: "100 people",
    included: ["Camping", "Bonfire", "Buffet meals"],
    food: "Buffet meal details should be confirmed with the campsite team.",
    checkIn: "2:30 PM",
    checkOut: "11:00 AM",
    badge: "New Year Special",
  },
  {
    id: "normal",
    name: "Lakeview Camping",
    price: 2000,
    description:
      "Enjoy a peaceful lakeside stay with tent accommodation, outdoor activities and meals in nature.",
    image: "/images/camping/normal-camping.webp",
    imageAlt: "Lakeview camping at Ananthagiri Hills",
    imageWidth: 1248,
    imageHeight: 832,
    duration: "4:00 PM – 11:00 AM",
    groupSize: "100 people",
    included: [
      "Tent stay",
      "Box cricket",
      "Volleyball",
      "Rope activities",
      "Hi-tea, dinner and breakfast",
    ],
    food: "Hi-tea, dinner and breakfast are included. Confirm the final menu with the operator.",
    checkIn: "4:00 PM",
    checkOut: "11:00 AM",
  },
  {
    id: "budget",
    name: "Budget Friendly Campsite",
    price: 1600,
    description:
      "Enjoy an affordable camping getaway surrounded by the natural beauty of Ananthagiri Hills.",
    image: "/images/camping/tent-stay.webp",
    imageAlt: "Tent stay at Ananthagiri Hills",
    imageWidth: 1248,
    imageHeight: 832,
    duration: "4:00 PM – 11:00 AM",
    groupSize: "100 people",
    included: [],
    food: "Confirm food inclusions with the campsite team.",
    checkIn: "4:00 PM",
    checkOut: "11:00 AM",
    badge: "Budget Friendly",
  },
  {
    id: "premium",
    name: "Premium Camping",
    price: 3500,
    description:
      "Enjoy a premium overnight camping experience amid the beautiful landscapes and forests of Ananthagiri Hills.",
    image: "/images/camping/lakeview-nature.webp",
    imageAlt: "Premium nature camping at Ananthagiri Hills",
    imageWidth: 1248,
    imageHeight: 832,
    duration: "4:00 PM – 11:00 AM",
    groupSize: "Unlimited",
    included: [],
    food: "Confirm premium package inclusions with the campsite team.",
    checkIn: "4:00 PM",
    checkOut: "11:00 AM",
  },
];

export function getPackage(id: PackageId): CampingPackage {
  return campingPackages.find((item) => item.id === id) ?? campingPackages[0];
}

export const packageOptions = campingPackages.map((item) => ({
  value: item.id,
  label: `${item.name} — ₹${item.price.toLocaleString("en-IN")} per person`,
}));
