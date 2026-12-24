import type { ItineraryDay } from "@/types";

export const itineraryDisclaimer =
  "Timings and activities are subject to confirmation by the campsite operator and weather conditions.";

export const itinerary: ItineraryDay[] = [
  {
    id: "day-1",
    label: "Day 01 · Arrival & evening",
    stops: [
      { time: "4:00 PM", title: "Arrival & Check-in" },
      { time: "5:00 PM", title: "Hi-tea & Snacks" },
      { time: "5:30 PM", title: "Outdoor Games" },
      { time: "8:40 PM", title: "Dinner" },
      { time: "11:00 PM", title: "Campfire" },
      { time: "12:00 AM", title: "Lights Off" },
    ],
  },
  {
    id: "day-2",
    label: "Day 02 · Morning & departure",
    stops: [
      { time: "7:00 AM", title: "Morning Activities" },
      { time: "8:30 AM", title: "Breakfast" },
      { time: "11:00 AM", title: "Checkout" },
    ],
  },
];
