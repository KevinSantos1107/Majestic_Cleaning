import { company } from "@/data/company";
import type { FaqItem } from "@/data/faq";
import { reviews, reviewSummary } from "@/data/reviews";
import { activeAreas } from "@/data/service-areas";
import { services, type Service } from "@/data/services";
import { socialLinks } from "@/data/social-links";
import { getCanonicalUrl } from "@/lib/seo-utils";

export type Crumb = { label: string; to?: string };

const MONTHS: Record<string, string> = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
};

export const BUSINESS_ID = () => `${getCanonicalUrl("/")}#business`;
export const WEBSITE_ID = () => `${getCanonicalUrl("/")}#website`;

/** Convert human-readable review dates (e.g. "July 2026") to ISO 8601 ("2026-07"). */
export function toIsoDatePublished(date?: string): string | undefined {
  if (!date) return undefined;
  const trimmed = date.trim();
  if (/^\d{4}(-\d{2}(-\d{2})?)?$/.test(trimmed)) return trimmed;
  const match = /^([A-Za-z]+)\s+(\d{4})$/.exec(trimmed);
  if (match) {
    const month = MONTHS[match[1]!.toLowerCase()];
    if (month) return `${match[2]}-${month}`;
  }
  return undefined;
}

function cityPlace(name: string) {
  return {
    "@type": "City",
    name,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Georgia",
    },
  };
}

/** Combine multiple Schema.org nodes into a single @graph document. */
export function schemaGraph(...nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.map(({ "@context": _ctx, ...rest }) => rest),
  };
}

export function localBusinessNode(options: { includeReviews?: boolean } = {}) {
  const { includeReviews = false } = options;
  const sameAs = [
    socialLinks.googleBusinessUrl,
    socialLinks.facebookUrl,
    socialLinks.instagramUrl,
  ].filter((url): url is string => Boolean(url));

  const logoUrl = getCanonicalUrl("/images/majestic-logo.png");

  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID(),
    name: company.name,
    description:
      "Six years of trusted professional cleaning in Greater Atlanta, offering residential, carpet, upholstery, deep, move-in/out, post-construction, and commercial cleaning.",
    slogan: company.slogan,
    url: getCanonicalUrl("/"),
    image: getCanonicalUrl("/images/og-majestic.jpg"),
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
      contentUrl: logoUrl,
      width: 256,
      height: 256,
    },
    email: company.contactEmail,
    telephone: company.smsNumber,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: company.city,
      addressRegion: company.region,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: company.geo.latitude,
      longitude: company.geo.longitude,
    },
    areaServed: activeAreas().map((a) => cityPlace(a.name)),
    sameAs,
    ...(company.foundingDate ? { foundingDate: company.foundingDate } : {}),
    ...(company.openingHours?.length
      ? {
          openingHoursSpecification: company.openingHours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [...h.dayOfWeek],
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cleaning Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: getCanonicalUrl(`/services/${s.slug}`),
        },
      })),
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: reviewSummary.averageRating,
      reviewCount: reviewSummary.totalCount,
      bestRating: 5,
      worstRating: 1,
    },
    ...(includeReviews
      ? {
          review: reviews.map((r) => {
            const datePublished = toIsoDatePublished(r.date);
            return {
              "@type": "Review",
              author: { "@type": "Person", name: r.name },
              reviewRating: {
                "@type": "Rating",
                ratingValue: r.rating,
                bestRating: 5,
                worstRating: 1,
              },
              reviewBody: r.text,
              ...(datePublished ? { datePublished } : {}),
            };
          }),
        }
      : {}),
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID(),
    url: getCanonicalUrl("/"),
    name: company.name,
    publisher: { "@id": BUSINESS_ID() },
  };
}

export function webPageNode(input: {
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage" | "FAQPage";
  path: string;
  name: string;
  description: string;
}) {
  const url = getCanonicalUrl(input.path);
  return {
    "@type": input.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    isPartOf: { "@id": WEBSITE_ID() },
    about: { "@id": BUSINESS_ID() },
  };
}

export function serviceNode(service: Service, path: string) {
  const url = getCanonicalUrl(path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    image: getCanonicalUrl(service.image),
    url,
    provider: { "@id": BUSINESS_ID() },
    areaServed: activeAreas().map((a) => cityPlace(a.name)),
  };
}

export function imageObjectNode(input: { path: string; caption: string }) {
  const url = getCanonicalUrl(input.path);
  return {
    "@type": "ImageObject",
    url,
    contentUrl: url,
    caption: input.caption,
    creditText: company.name,
  };
}

export function serviceImageNodes(service: Service) {
  const seen = new Set<string>();
  const nodes: ReturnType<typeof imageObjectNode>[] = [];

  const pushUnique = (imgPath: string | undefined, caption: string) => {
    if (!imgPath || seen.has(imgPath)) return;
    seen.add(imgPath);
    nodes.push(imageObjectNode({ path: imgPath, caption }));
  };

  pushUnique(service.beforeImage, service.beforeAlt ?? `${service.name} before cleaning`);
  pushUnique(service.afterImage, service.afterAlt ?? `${service.name} after cleaning`);
  for (const photo of service.gallery ?? []) {
    pushUnique(photo.src, photo.alt);
  }

  return nodes;
}

export function breadcrumbNode(items: Crumb[], path: string) {
  const all = [{ label: "Home", to: "/" }, ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: getCanonicalUrl(c.to ?? path),
    })),
  };
}

export function faqNode(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items
      .filter((f) => !f.pending)
      .map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
  };
}

export function breadcrumbLd(items: Crumb[], path: string) {
  return {
    "@context": "https://schema.org",
    ...breadcrumbNode(items, path),
  };
}

export const faqLd = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  ...faqNode(items),
});
