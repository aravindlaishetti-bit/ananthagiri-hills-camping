export type GuestReview = {
  id: string;
  name: string;
  review: string;
  /** Only set when a verified rating is available. */
  rating?: number;
  /** Only set when a verified review date is available. */
  date?: string;
  source: string;
};

// Only real guest feedback already present in the project is included here.
// Do not add fabricated names, ratings, dates, or testimonials.
export const guestReviews: GuestReview[] = [
  {
    id: "preeti",
    name: "Preeti",
    review:
      "Absolutely loved the lakeside camping experience! The tents were clean and comfortable, and the food was delicious. The evening music and outdoor activities made it even more fun. Definitely coming back.",
    source: "Guest review on Facebook",
  },
  {
    id: "shruri",
    name: "Shruri",
    review:
      "The Most Magical Camping Trip Ever! OMG, this trip was everything I needed and more! The view was straight out of a dream, and waking up to the cool morning breeze was just perfect. The bonfire night was sooo much fun, and the food? Absolutely delicious! Can’t wait to come back!",
    source: "Guest review",
  },
];
