import type { FaqItem } from "@/data/faq";
import { getCanonicalUrl } from "@/lib/seo-utils";

export type Crumb = { label: string; to?: string };

export function breadcrumbLd(items: Crumb[], path: string) {
  const all = [{ label: "Home", to: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: getCanonicalUrl(c.to ?? path),
    })),
  };
}

export const faqLd = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items
    .filter((f) => !f.pending)
    .map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
});
