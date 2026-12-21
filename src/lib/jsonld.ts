import { business } from "@/data/business";
import { campingPackages } from "@/data/packages";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.name,
    alternateName: business.shortName,
    email: business.email,
    telephone: business.phoneDial,
    url: business.siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vikarabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
  };
}

export function offersSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: campingPackages.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: `${item.name} at ${business.shortName}`,
        description: item.description,
        image: new URL(item.image, business.siteUrl).toString(),
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: item.price,
          url: business.siteUrl,
        },
      },
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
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
      item: new URL(item.path, business.siteUrl).toString(),
    })),
  };
}

