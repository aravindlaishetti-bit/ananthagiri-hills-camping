import type { CampingPackage, PackageId } from "@/types";

const newYearGallery = [
  { src: "/images/packages/new-year/new1.jpeg", alt: "New Year lakeside camping setup at Ananthagirihills Amazing Camping", width: 1200, height: 900 },
  { src: "/images/packages/new-year/new2.jpeg", alt: "Lakeside camping ambience for New Year celebration at Ananthagirihills Amazing Camping", width: 1200, height: 900 },
  { src: "/images/packages/new-year/new3.jpeg", alt: "New Year camping night atmosphere at Ananthagirihills Amazing Camping", width: 1200, height: 900 },
  { src: "/images/packages/new-year/new4.jpeg", alt: "Guests enjoying the New Year camping experience at Ananthagirihills Amazing Camping", width: 1200, height: 900 },
  { src: "/images/packages/new-year/new5.jpeg", alt: "Outdoor camping moments for New Year at Ananthagirihills Amazing Camping", width: 1200, height: 900 },
  { src: "/images/packages/new-year/new6.jpeg", alt: "Nature and lakeside views during New Year camping at Ananthagirihills Amazing Camping", width: 1200, height: 900 },
] as const;

export const campingPackages: CampingPackage[] = [
  {
    id: "new-year",
    name: "New Year Lakeside Camping",
    price: 2699,
    priceLabel: "Per person",
    description:
      "Welcome 2027 with an unforgettable lakeside camping experience, surrounded by beautiful nature, exciting activities, delicious food and memorable moments.",
    image: "/images/packages/new-year/new1.jpeg",
    imageAlt: "New Year lakeside camping at Ananthagirihills Amazing Camping",
    imageWidth: 1200,
    imageHeight: 900,
    duration: "3:00 PM – 11:00 AM",
    groupSize: "100 people",
    included: ["Tent stay", "New Year lakeside camping experience", "Dinner, breakfast & veg starters", "Activities & memorable moments"],
    food: "Full New Year menu included. See Dinner, Breakfast and Veg Starters in package details.",
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    badge: "NEW YEAR SPECIAL",
    offerLabel: "Special New Year Offer",
    urgencyLabel: "Limited Slots – Only 100 Guests",
    featured: true,
    dateLabel: "New Year 2027",
    experienceLabel: "Tent stay and New Year lakeside camping experience",
    childPriceNote: "Child pricing is available on enquiry (not listed for this package).",
    detailHighlights: [
      "Welcome 2027 by the Lake!",
      "Limited Slots Available – Grab Your Spot Fast!",
      "Premium lakeside New Year celebration with nature, food and activities.",
    ],
    gallery: [...newYearGallery],
    video: {
      src: "/videos/packages/newvid1.mp4",
      poster: "/images/packages/new-year/new1.jpeg",
      title: "New Year Lakeside Camping 2027",
    },
    menuSections: [
      {
        title: "Dinner",
        timing: "8:30 PM – 10:30 PM",
        items: [
          "Bagara Rice",
          "Steamed Rice",
          "Chicken Curry",
          "Paneer Curry",
          "Mixed Vegetable Curry",
          "Roti",
          "Dessert",
        ],
      },
      {
        title: "Breakfast",
        timing: "8:30 AM – 10:00 AM",
        items: [
          "Chicken Biryani",
          "Veg Biryani",
          "Jeera Rice",
          "Chicken Curry",
          "Mixed Vegetable Curry",
          "Paneer Curry",
          "Steamed Rice",
          "Rumali Roti",
          "Dessert",
        ],
      },
      {
        title: "Veg Starters",
        items: ["Bonda", "Idli", "Vada", "Upma", "Poha"],
      },
    ],
  },
  {
    id: "new-year-grand",
    name: "New Year Ananthagiri Hills Package",
    price: 2800,
    priceLabel: "Per person",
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
    badge: "New Year Package",
    dateLabel: "New Year 2027",
    detailHighlights: ["Scenic hill views", "Bonfire celebration", "Buffet meals (confirm details)"],
  },
  {
    id: "normal",
    name: "Lake View Camping",
    price: 2000,
    priceLabel: "Adult / per person",
    priceOptions: [
      { label: "Adult", price: 2000, unit: "per person" },
      { label: "Child", price: 1200, unit: "per child" },
    ],
    description:
      "Enjoy a peaceful lakeside stay with tent accommodation, outdoor activities and meals in nature.",
    image: "/images/camping/normal-camping.webp",
    imageAlt: "Lake view camping at Ananthagiri Hills",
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
    detailHighlights: ["Lakeside setting", "Outdoor games included", "Meals included (confirm menu)"],
  },
  {
    id: "budget",
    name: "Normal Camping",
    price: 1600,
    priceLabel: "Adult / per person",
    priceOptions: [
      { label: "Adult", price: 1600, unit: "per person" },
      { label: "Child", price: 900, unit: "per child" },
    ],
    description:
      "Enjoy an affordable camping getaway surrounded by the natural beauty of Ananthagiri Hills.",
    image: "/images/camping/tent-stay.webp",
    imageAlt: "Tent stay at Ananthagiri Hills",
    imageWidth: 1248,
    imageHeight: 832,
    duration: "4:00 PM – 11:00 AM",
    groupSize: "100 people",
    included: ["Tent stay", "Camping experience", "Nature surroundings"],
    food: "Confirm food inclusions with the campsite team.",
    checkIn: "4:00 PM",
    checkOut: "11:00 AM",
    badge: "Budget Friendly",
    detailHighlights: ["Affordable camping option", "Comfortable tent stay", "Great for groups and families"],
  },
  {
    id: "premium",
    name: "Premium Camping",
    price: 3500,
    priceLabel: "Per person",
    description:
      "Enjoy a premium overnight camping experience amid the beautiful landscapes and forests of Ananthagiri Hills.",
    image: "/images/camping/lakeview-nature.webp",
    imageAlt: "Premium nature camping at Ananthagiri Hills",
    imageWidth: 1248,
    imageHeight: 832,
    duration: "4:00 PM – 11:00 AM",
    groupSize: "Unlimited",
    included: ["Premium camping stay", "Nature-focused experience"],
    food: "Confirm premium package inclusions with the campsite team.",
    checkIn: "4:00 PM",
    checkOut: "11:00 AM",
    detailHighlights: ["Premium overnight stay", "Scenic natural surroundings", "Confirm inclusions on enquiry"],
  },
];

export function getPackage(id: PackageId): CampingPackage {
  return campingPackages.find((item) => item.id === id) ?? campingPackages[0];
}

export const packageOptions = campingPackages.map((item) => ({
  value: item.id,
  label:
    item.id === "budget"
      ? `${item.name} - ₹1,600 adult / ₹900 child`
      : item.id === "normal"
        ? `${item.name} - ₹2,000 adult / ₹1,200 child`
        : item.id === "new-year"
          ? `${item.name} - ₹2,699 per person`
          : `${item.name} - ₹${item.price.toLocaleString("en-IN")} per person`,
}));

export function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
