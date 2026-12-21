import type { ItineraryDay } from "@/types";

export const itineraryDisclaimer =
  "This is an indicative schedule based on earlier campsite information. Timings and activities are subject to confirmation by the campsite operator and may change depending on weather and group size.";

export const itinerary: ItineraryDay[] = [
  {
    id: "day-1",
    label: "Day 01 · Arrival & evening",
    stops: [
      {
        time: "4:00 PM",
        title: "Report to campsite",
        detail: "Arrive, check in and settle into your tent.",
      },
      {
        time: "5:00 PM",
        title: "Hi-tea and snacks",
        detail: "Tea, coffee and snacks to begin the evening.",
      },
      {
        time: "5:30 PM",
        title: "Outdoor games and rope activities",
        detail: "Box cricket, volleyball and rope activities.",
      },
      {
        time: "8:40 PM – 10:30 PM",
        title: "Dinner",
        detail: "Dinner as per the confirmed menu for your date.",
      },
      {
        time: "11:00 PM",
        title: "Campfire",
        detail: "Campfire depends on weather conditions and operator confirmation.",
      },
      {
        time: "12:00 AM",
        title: "Lights off",
        detail: "Sleeping time at the campsite.",
      },
    ],
  },
  {
    id: "day-2",
    label: "Day 02 · Morning & departure",
    stops: [
      {
        time: "7:00 AM – 9:00 AM",
        title: "Adventure rope activities",
        detail: "A final round of adventure rope activities, subject to conditions.",
      },
      {
        time: "8:30 AM – 10:00 AM",
        title: "Breakfast",
        detail: "Breakfast as confirmed for your booking.",
      },
      {
        time: "11:00 AM",
        title: "Checkout and departure",
        detail: "Check out and begin your journey back.",
      },
    ],
  },
];
