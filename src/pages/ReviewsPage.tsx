import { SeoHead } from "@/lib/seo";
import { breadcrumbLd } from "@/components/site/Breadcrumbs";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { ReviewsList } from "@/components/site/Reviews";
import { Section } from "@/components/site/Section";

export function ReviewsPage() {
  const crumbs = [{ label: "Reviews" }];
  return (
    <>
      <SeoHead
        title="Customer Reviews | Majestic Cleaning Services Atlanta"
        description="Read what customers say about Majestic Cleaning Services in Atlanta, GA."
        path="/reviews"
        schemas={[breadcrumbLd(crumbs, "/reviews")]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Testimonials"
        title="Customer Reviews"
        intro="Honest feedback from the people we clean for."
      />
      <Section tone="off">
        <ReviewsList />
      </Section>
      <CtaBanner />
    </>
  );
}
