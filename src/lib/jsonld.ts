import { business } from "@/data/business";
import { campingPackages } from "@/data/packages";

const contentLastModified = "2026-12-24";

const businessId = `${business.siteUrl}/#business`;
export const organizationId = `${business.siteUrl}/#organization`;
export const websiteId = `${business.siteUrl}/#website`;

export const heroImage = "/images/hero/ananthagiri-hills-lakeside-campsite-hero.png";
export const heroImageAlt =
  "Ananthagirihills Amazing Camping tents and lakeside surroundings in Ananthagiri Hills, Vikarabad";
export const heroImageWidth = 1182;
export const heroImageHeight = 665;

export function absoluteUrl(path = "/") {
  return new URL(path, business.siteUrl).toString();
}

export function localBusinessSchema() {
  return {
    "@type": "Campground",
    "@id": businessId,
    name: business.name,
    description:
      "Tent camping and outdoor experiences in Ananthagiri Hills, Vikarabad, Telangana, with lake view surroundings, outdoor games, rope activities and meals.",
    url: business.siteUrl,
    telephone: business.phoneDial,
    email: business.email,
    image: absoluteUrl(heroImage),
    hasMap: business.mapsUrl,
    inLanguage: "en-IN",
    areaServed: {
      "@type": "Place",
      name: business.locationLabel,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.phoneDial,
      email: business.email,
      contactType: "reservations",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vikarabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
  };
}

export function siteGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: business.name,
        url: business.siteUrl,
        telephone: business.phoneDial,
        email: business.email,
        logo: absoluteUrl("/icon.png"),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: business.phoneDial,
          email: business.email,
          contactType: "customer service",
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: business.name,
        url: business.siteUrl,
        inLanguage: "en-IN",
        publisher: { "@id": organizationId },
      },
      localBusinessSchema(),
    ],
  };
}

export function webPageSchema({
  title,
  description,
  path,
  image = heroImage,
  imageAlt = heroImageAlt,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}) {
  const isHeroImage = image === heroImage;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(image),
      ...(isHeroImage
        ? { width: heroImageWidth, height: heroImageHeight }
        : {}),
      caption: imageAlt,
    },
    dateModified: contentLastModified,
  };
}

export function packagesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${absoluteUrl("/packages")}#packages-list`,
    name: `Camping packages at ${business.name}`,
    url: absoluteUrl("/packages"),
    inLanguage: "en-IN",
    itemListElement: campingPackages.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        "@id": `${absoluteUrl("/packages")}#${item.id}`,
        name: `${item.name} at ${business.name}`,
        description: item.description,
        url: absoluteUrl("/packages"),
        image: absoluteUrl(item.image),
        serviceType: "Camping package",
        provider: { "@id": businessId },
        areaServed: {
          "@type": "Place",
          name: business.locationLabel,
        },
        offers: item.priceOptions
          ? item.priceOptions.map((option) => ({
              "@type": "Offer",
              name: option.label,
              priceCurrency: "INR",
              price: option.price,
              url: absoluteUrl("/packages"),
              seller: { "@id": businessId },
            }))
          : {
              "@type": "Offer",
              priceCurrency: "INR",
              price: item.price,
              url: absoluteUrl("/packages"),
              seller: { "@id": businessId },
            },
      },
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl("/faq")}#faq`,
    url: absoluteUrl("/faq"),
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
