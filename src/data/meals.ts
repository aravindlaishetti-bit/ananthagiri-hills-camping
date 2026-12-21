
import type { Meal } from "@/types";

export const mealNote =
  "The final menu may vary depending on the selected package and date. Please confirm the available meals with the campsite team before booking. Buffet availability is not guaranteed.";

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
    note: "Please confirm the final dinner menu with the campsite team.",
  },
  {
    id: "breakfast",
    name: "Breakfast",
    timing: "8:30 AM – 10:00 AM",
    items: ["Idli", "Vada", "Puri", "Upma", "Poha"],
    note: "Final breakfast items are confirmed by the operator for your selected date.",
  },
];
