import { SeoHead } from "@/lib/seo";
import { breadcrumbNode, schemaGraph, webPageNode } from "@/lib/structured-data";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { ServiceCards } from "@/components/site/ServiceCards";
import { SmsButton } from "@/components/site/SmsButton";

export function ServicesIndexPage() {
  const crumbs = [{ label: "Services" }];
  return (
    <>
      <SeoHead
        title="Cleaning Services in Atlanta, GA | Majestic Cleaning"
        description="Carpet, upholstery, regular house, deep, move-in/move-out, post-construction and commercial cleaning in Atlanta, GA."
        path="/services"
        schemas={[
          schemaGraph(
            webPageNode({
              type: "CollectionPage",
              path: "/services",
              name: "Cleaning Services in Atlanta, GA | Majestic Cleaning",
              description:
                "Carpet, upholstery, regular house, deep, move-in/move-out, post-construction and commercial cleaning in Atlanta, GA.",
            }),
            breadcrumbNode(crumbs, "/services"),
          ),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Our services"
        title="Cleaning Services in Atlanta, GA"
        intro="From weekly house cleaning to carpets, upholstery and commercial spaces — choose the service that fits your needs."
      >
        <SmsButton location="services_hero" />
      </PageHero>
      <Section tone="off">
        <ServiceCards />
      </Section>
      <CtaBanner />
    </>
  );
}
