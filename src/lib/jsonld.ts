import { business } from "@/data/business";
import { campingPackages } from "@/data/packages";

const businessId = `${business.siteUrl}/#business`;

export function absoluteUrl(path = "/") {
  return new URL(path, business.siteUrl).toString();
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Campground",
    "@id": businessId,
    name: business.name,
    description:
      "Tent camping and outdoor experiences in Ananthagiri Hills, Vikarabad, Telangana, with lakeside surroundings, activities and meals.",
    url: business.siteUrl,
    telephone: business.phoneDial,
    email: business.email,
    image: absoluteUrl("/images/hero/campsite-hero.webp"),
    hasMap: business.mapsUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vikarabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
  };
}

export function packagesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Camping packages at ${business.name}`,
    itemListElement: campingPackages.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        "@id": `${absoluteUrl("/packages")}#${item.id}`,
        name: `${item.name} at ${business.name}`,
        description: item.description,
        image: absoluteUrl(item.image),
        provider: { "@id": businessId },
        areaServed: {
          "@type": "Place",
          name: "Ananthagiri Hills, Vikarabad, Telangana",
        },
        offers: item.priceOptions
          ? item.priceOptions.map((option) => ({
              "@type": "Offer",
              name: option.label,
              priceCurrency: "INR",
              price: option.price,
              url: absoluteUrl("/packages"),
            }))
          : {
              "@type": "Offer",
              priceCurrency: "INR",
              price: item.price,
              url: absoluteUrl("/packages"),
            },
      },
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en-IN",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
