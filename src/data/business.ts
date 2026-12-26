import type { NavItem } from "@/types";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ananthagirihillsamazingcamping.com"
).replace(/\/+$/, "");

export const business = {
  name: "Ananthagirihills Amazing Camping",
  shortName: "Ananthagirihills Amazing Camping",
  legalLocation: "Ananthagiri Hills, Vikarabad, Telangana, India",
  locationLabel: "Ananthagiri Hills, Vikarabad, Telangana",
  phoneDisplay: "+91 6305519393",
  phoneDial: "+916305519393",
  whatsappNumber: "916305519393",
  whatsappBase: "https://wa.me/916305519393",
  email: "sunriseananthagiriadventure@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/G927UC3h7VuKYeAv8?g_st=iwb",
  siteUrl,
  prices: {
    normalAdult: 1600,
    normalChild: 900,
    lakeViewAdult: 2000,
    lakeViewChild: 1200,
    newYear: 2499,
    newYearHills: 2599,
  },
  announcement: {
    enabled: true,
    text: "",
  },
  campaign: {
    enabled: true,
    endsOn: "2027-01-05T23:59:59+05:30",
    label: "New Year 2027",
    heading: "Welcome 2027 Under The Stars.",
    description:
      "Celebrate the New Year surrounded by nature, lakeside views, outdoor experiences, delicious food and unforgettable memories.",
    price: 2499,
    enquiryLabel: "Enquire for New Year camping",
  },
  social: {
    instagram: null,
    facebook: null,
    youtube: null,
  },
  designer: {
    name: "Aravind Laishetti",
    url: "https://www.linkedin.com/in/aravind-laishetti-32491037a",
  },
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Activities", href: "/activities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const bookNowMessage =
  "Hello Ananthagirihills Amazing Camping! I would like to book my camping. Please share availability and details.";

export const footerNav = [
  {
    title: "Explore",
    links: [
      { label: "Camping packages", href: "/packages" },
      { label: "About us", href: "/about" },
      { label: "Activities & experience", href: "/activities" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Helpful information",
    links: [
      { label: "FAQs", href: "/faq" },
      { label: "Contact us", href: "/contact" },
      { label: "Booking & cancellation", href: "/booking-policy" },
      { label: "Safety information", href: "/safety" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms & conditions", href: "/terms" },
    ],
  },
] as const;
