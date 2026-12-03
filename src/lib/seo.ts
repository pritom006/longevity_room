import type { Metadata } from "next";
import { site, hasAddress } from "./site";
import type { Service } from "./services";

/** Builds consistent per-page metadata: title, description, canonical URL, Open Graph and Twitter. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = new URL(path, site.url).toString();
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
    },
  };
}

const abs = (path: string) => new URL(path, site.url).toString();

/** Removes empty strings, empty arrays and empty objects so structured data never contains placeholders. */
function clean<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map(clean).filter((v) => !isEmpty(v)) as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      const c = clean(v);
      if (!isEmpty(c)) out[k] = c;
    }
    return out as T;
  }
  return value;
}
function isEmpty(v: unknown) {
  if (v === "" || v === null || v === undefined) return true;
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === "object") {
    const keys = Object.keys(v as object);
    return keys.length === 0 || (keys.length === 1 && keys[0] === "@type");
  }
  return false;
}

export function businessSchema() {
  return clean({
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": abs("/#business"),
    name: site.name,
    description: site.description,
    url: site.url,
    logo: abs("/icon.svg"),
    image: abs("/opengraph-image"),
    email: site.email,
    telephone: site.phone,
    address: hasAddress
      ? {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        }
      : "",
    geo: site.geo.latitude
      ? { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude }
      : "",
    hasMap: site.googleMapsUrl,
    openingHoursSpecification: site.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: Object.values(site.social),
  });
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    name: site.name,
    url: site.url,
    publisher: { "@id": abs("/#business") },
  };
}

export function serviceSchema(s: Service) {
  return clean({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: abs(`/treatments/${s.slug}`),
    provider: { "@id": abs("/#business") },
  });
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
