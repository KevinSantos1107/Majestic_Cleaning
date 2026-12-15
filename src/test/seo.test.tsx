import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "@/App";
import { company } from "@/data/company";
import { getService } from "@/data/services";
import { getCanonicalUrl, getSiteUrl } from "@/lib/seo-utils";
import {
  BUSINESS_ID,
  localBusinessNode,
  schemaGraph,
  serviceImageNodes,
  serviceNode,
  toIsoDatePublished,
  websiteNode,
} from "@/lib/structured-data";

describe("SEO & Structured Data", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.head.innerHTML = "";
  });

  it("always returns absolute canonical URLs even when VITE_SITE_URL is unset", () => {
    const original = company.siteUrl;
    (company as { siteUrl: string | null }).siteUrl = null;
    try {
      expect(getSiteUrl()).toBe(`https://${company.intendedDomain}`);
      expect(getCanonicalUrl("/")).toBe(`https://${company.intendedDomain}/`);
      expect(getCanonicalUrl("/about-us/")).toBe(`https://${company.intendedDomain}/about-us`);
    } finally {
      (company as { siteUrl: string | null }).siteUrl = original;
    }
  });

  it("keeps canonical and og:url absolute after React client hydration", () => {
    const original = company.siteUrl;
    (company as { siteUrl: string | null }).siteUrl = null;
    try {
      render(
        <MemoryRouter initialEntries={["/about-us"]}>
          <App />
        </MemoryRouter>,
      );
      const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      const ogUrl = document.head.querySelector<HTMLMetaElement>('meta[property="og:url"]');
      const ogImageWidth = document.head.querySelector<HTMLMetaElement>(
        'meta[property="og:image:width"]',
      );
      const ogImageHeight = document.head.querySelector<HTMLMetaElement>(
        'meta[property="og:image:height"]',
      );
      const ogImageType = document.head.querySelector<HTMLMetaElement>(
        'meta[property="og:image:type"]',
      );
      const ogImageSecure = document.head.querySelector<HTMLMetaElement>(
        'meta[property="og:image:secure_url"]',
      );
      const twitterTitle = document.head.querySelector<HTMLMetaElement>(
        'meta[name="twitter:title"]',
      );
      expect(canonical?.getAttribute("href")).toBe(`https://${company.intendedDomain}/about-us`);
      expect(ogUrl?.getAttribute("content")).toBe(`https://${company.intendedDomain}/about-us`);
      expect(ogImageWidth?.getAttribute("content")).toBe("1200");
      expect(ogImageHeight?.getAttribute("content")).toBe("630");
      expect(ogImageType?.getAttribute("content")).toBe("image/jpeg");
      expect(ogImageSecure?.getAttribute("content")).toBe(
        `https://${company.intendedDomain}/images/og-majestic.jpg`,
      );
      expect(twitterTitle?.getAttribute("content")).toContain("About Us");
    } finally {
      (company as { siteUrl: string | null }).siteUrl = original;
    }
  });

  it("builds a unified LocalBusiness @graph with geo, City areaServed, OfferCatalog, ImageObject logo, and ISO review dates", () => {
    expect(toIsoDatePublished("July 2026")).toBe("2026-07");
    expect(toIsoDatePublished("2026-07-15")).toBe("2026-07-15");

    const business = localBusinessNode({ includeReviews: true });
    expect(business["@id"]).toBe(BUSINESS_ID());
    expect(business.geo).toEqual({
      "@type": "GeoCoordinates",
      latitude: company.geo.latitude,
      longitude: company.geo.longitude,
    });
    expect(business.logo).toMatchObject({
      "@type": "ImageObject",
      width: 256,
      height: 256,
    });
    expect(business.areaServed[0]).toMatchObject({
      "@type": "City",
      containedInPlace: { "@type": "AdministrativeArea", name: "Georgia" },
    });
    expect(business.hasOfferCatalog["@type"]).toBe("OfferCatalog");
    expect(business.hasOfferCatalog.itemListElement.length).toBeGreaterThanOrEqual(7);
    expect(business.review?.length).toBeGreaterThan(0);
    expect(business.review?.[0]?.datePublished).toMatch(/^\d{4}-\d{2}$/);

    const graph = schemaGraph(business, websiteNode());
    expect(graph["@context"]).toBe("https://schema.org");
    expect(graph["@graph"]).toHaveLength(2);
  });

  it("links Service provider by @id and generates ImageObject nodes for service galleries", () => {
    const carpet = getService("carpet-cleaning");
    expect(carpet).toBeDefined();
    if (!carpet) return;

    const svc = serviceNode(carpet, "/services/carpet-cleaning");
    expect(svc.provider).toEqual({ "@id": BUSINESS_ID() });
    expect(svc.description).toBe(carpet.metaDescription);
    expect(svc.url).toBe(getCanonicalUrl("/services/carpet-cleaning"));

    const imgs = serviceImageNodes(carpet);
    expect(imgs.length).toBeGreaterThan(2);
    expect(imgs[0]).toMatchObject({
      "@type": "ImageObject",
      creditText: company.name,
    });
  });
});
