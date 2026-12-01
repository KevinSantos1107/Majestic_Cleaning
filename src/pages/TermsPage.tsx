import { company } from "@/data/company";
import { SeoHead } from "@/lib/seo";
import { breadcrumbLd } from "@/components/site/Breadcrumbs";
import { PageHero } from "@/components/site/PageHero";
import { PendingNote, Section } from "@/components/site/Section";

export function TermsPage() {
  const crumbs = [{ label: "Terms & Conditions" }];
  return (
    <>
      <SeoHead
        title="Terms & Conditions | Majestic Cleaning Services"
        description="Terms for estimate requests and cleaning services from Majestic Cleaning Services."
        path="/terms"
        noindex
        schemas={[breadcrumbLd(crumbs, "/terms")]}
      />
      <PageHero crumbs={crumbs} title="Terms & Conditions" />
      <Section>
        <article className="mx-auto max-w-3xl space-y-6 leading-relaxed text-ink [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold">
          <PendingNote>
            Draft for client legal review prior to publication. Cancellation and payment terms will
            be finalized once confirmed by {company.name}.
          </PendingNote>
          <h2>1. Estimate Requests</h2>
          <p>
            Submitting an estimate request does not create a confirmed booking. Estimates are free
            and are confirmed directly with you after reviewing your service details.
          </p>
          <h2>2. Scheduling</h2>
          <p>
            Your preferred date in the estimate form is a scheduling preference. Final service dates
            and arrival windows are confirmed directly by text message or email.
          </p>
          <h2>3. Cancellations &amp; Rescheduling</h2>
          <p>
            Cancellation and rescheduling policies will be confirmed with you when your appointment
            is scheduled.
          </p>
          <h2>4. Payments</h2>
          <p>
            Accepted payment methods and payment timing will be provided alongside your confirmed
            estimate.
          </p>
          <h2>5. Service Conditions</h2>
          <p>
            Specific preparation requirements or conditions for carpet, upholstery, residential, or
            commercial services will be explained before work begins.
          </p>
        </article>
      </Section>
    </>
  );
}
