import type { Metadata } from "next";
import { business, media } from "./site";
import type { Service } from "./services";

export type TrailItem = { label: string; path: string };

const businessId = business.url + "/#business";
const websiteId = business.url + "/#website";
const developerId = "https://www.eslam-elshikh.com/#person";

export function pageMetadata(title: string, description: string, path: string, image: string = media.hero.src): Metadata {
  const url = business.url + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "ar_SA",
      siteName: business.name,
      title,
      description,
      url,
      images: [{ url: business.url + image, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [business.url + image] },
  };
}

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: business.name,
      url: business.url + "/",
      inLanguage: "ar-SA",
      publisher: { "@id": businessId },
      creator: { "@id": developerId },
    },
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": businessId,
      name: business.name,
      url: business.url + "/",
      description: business.description,
      image: business.url + media.workshop.src,
      telephone: business.internationalPhone,
      address: {
        "@type": "PostalAddress",
        streetAddress: business.street,
        addressLocality: business.city,
        postalCode: business.postalCode,
        addressCountry: "SA",
      },
      geo: { "@type": "GeoCoordinates", latitude: business.latitude, longitude: business.longitude },
      hasMap: business.mapsUrl,
      areaServed: { "@type": "City", name: business.city },
    },
    {
      "@type": "Person",
      "@id": developerId,
      name: "إسلام الشيخ",
      url: "https://www.eslam-elshikh.com/",
      sameAs: ["https://github.com/EslamElshikh-dev"],
    },
  ],
};

export function breadcrumbSchema(items: readonly TrailItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: business.url + item.path,
    })),
  };
}

export function serviceSchema(service: Service, path: string) {
  const url = business.url + path;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": url + "#service",
    name: service.heading,
    serviceType: service.name,
    description: service.description,
    url,
    areaServed: { "@type": "City", name: business.city },
    provider: { "@id": businessId },
    image: service.image ? business.url + media[service.image].src : undefined,
  };
}
