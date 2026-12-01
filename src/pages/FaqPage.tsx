import { faqs } from "@/data/faq";
import { SeoHead } from "@/lib/seo";
import { breadcrumbLd } from "@/components/site/Breadcrumbs";
import { CtaBanner } from "@/components/site/CtaBanner";
import { FaqAccordion, faqLd } from "@/components/site/FaqAccordion";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { PendingNote, Section } from "@/components/site/Section";

export function FaqPage() {
  const crumbs = [{ label: "FAQ" }];
  return (
    <>
      <SeoHead
        title="FAQ | Majestic Cleaning Services Atlanta"
        description="Answers to common questions about carpet, upholstery, house and commercial cleaning with Majestic in Atlanta, GA."
        path="/faq"
        schemas={[faqLd(faqs), breadcrumbLd(crumbs, "/faq")]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Help"
        title="Frequently Asked Questions"
        intro="Can't find your answer? Send us a text — we're happy to help."
      />
      <Section>
        <Reveal variant="fade-up" className="mx-auto max-w-3xl space-y-6">
          <PendingNote>
            Questions marked &ldquo;Answer pending final confirmation&rdquo; use provisional
            operational wording until confirmed by Majestic Cleaning Services.
          </PendingNote>
          <FaqAccordion items={faqs} />
        </Reveal>
      </Section>
      <CtaBanner />
    </>
  );
}
