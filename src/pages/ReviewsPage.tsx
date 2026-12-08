import { SeoHead } from "@/lib/seo";
import { breadcrumbNode, localBusinessNode, schemaGraph, webPageNode } from "@/lib/structured-data";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { ReviewsList } from "@/components/site/Reviews";
import { Section } from "@/components/site/Section";
import { SocialLinksRow } from "@/components/site/SocialLinks";

export function ReviewsPage() {
  const crumbs = [{ label: "Reviews" }];
  return (
    <>
      <SeoHead
        title="Customer Reviews | Majestic Cleaning Services Atlanta"
        description="Read verified 5-star customer reviews for Majestic Cleaning Services in Atlanta, GA, or leave your own Google review."
        path="/reviews"
        schemas={[
          schemaGraph(
            webPageNode({
              path: "/reviews",
              name: "Customer Reviews | Majestic Cleaning Services Atlanta",
              description:
                "Read verified 5-star customer reviews for Majestic Cleaning Services in Atlanta, GA, or leave your own Google review.",
            }),
            localBusinessNode({ includeReviews: true }),
            breadcrumbNode(crumbs, "/reviews"),
          ),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Testimonials"
        title="Customer Reviews"
        intro="Verified 5-star feedback from the Atlanta homes and businesses we clean."
      />
      <Section tone="off">
        <ReviewsList />

        <Reveal variant="fade-up" className="mt-10">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
                Connect With Us
              </p>
              <p className="mt-1 text-sm text-ink">
                Follow Majestic Cleaning Services on Instagram and Facebook for before-and-after
                photos and cleaning updates.
              </p>
            </div>
            <SocialLinksRow variant="light" showLabels includeGoogle={false} />
          </div>
        </Reveal>
      </Section>
      <CtaBanner />
    </>
  );
}
