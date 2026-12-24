import type { Meal } from "@/types";

export const mealNote =
  "Menu may vary depending on the selected package and date. Confirm with the campsite team.";

export const meals: Meal[] = [
  {
    id: "dinner",
    name: "Dinner",
    timing: "8:30 PM – 10:30 PM",
    items: [],
    image: "/images/food/dinner.webp",
    imageAlt: "Meal served at the Ananthagiri Hills campsite",
    imageWidth: 1400,
    imageHeight: 934,
    menuOptions: [
      {
        id: "menu-a",
        name: "Dinner Menu",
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
    ],
  },
  {
    id: "breakfast",
    name: "Breakfast",
    timing: "8:30 AM – 10:00 AM",
    items: ["Idli", "Vada", "Puri", "Upma", "Poha"],
    image: "/images/gallery/campsite-moment-05.webp",
    imageAlt: "Food served at the Ananthagiri Hills campsite",
    imageWidth: 1200,
    imageHeight: 800,
  },
];
