import { Link } from "react-router-dom";
import { company } from "@/data/company";
import { SeoHead } from "@/lib/seo";
import { smsHref, onSmsClick } from "@/lib/sms";
import { breadcrumbLd } from "@/lib/structured-data";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";

export function TermsPage() {
  const crumbs = [{ label: "Service Terms & Conditions" }];
  return (
    <>
      <SeoHead
        title="Service Terms & Conditions | Majestic Cleaning Services"
        description="Service terms, estimates, minimum service charge, payment, cancellation, and property access policies for Majestic Cleaning Services."
        path="/terms"
        noindex
        schemas={[breadcrumbLd(crumbs, "/terms")]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Legal & Service Policies"
        title="Service Terms & Conditions"
        intro="Effective as of the official launch of this website."
      />
      <Section>
        <article className="mx-auto max-w-3xl space-y-6 break-words leading-relaxed text-ink [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold">
          <h2>1. Estimates and Pricing</h2>
          <p>
            Estimates are free and based on the information provided. Submitting an estimate request
            does not create a confirmed booking. Final pricing is subject to an on-site assessment,
            and any adjustments or additional work must be communicated and approved before
            proceeding.
          </p>

          <h2>2. Minimum Service Charge</h2>
          <p>
            Our minimum quoted service amount is $150 per appointment, regardless of the number of
            rooms or areas requested.{" "}
            <Link
              to="/areas-we-serve"
              className="font-semibold text-primary underline underline-offset-2 hover:text-gold-deep"
            >
              Applicable travel fees
            </Link>{" "}
            are reflected separately in the final estimate.
            {/* NOTE (Promotion pending client decision): If the New Customer Promotion is enabled
                on the site, update this sentence to:
                "Applicable promotional discounts and travel fees are reflected separately in the final estimate." */}
          </p>

          <h2>3. Payment</h2>
          <p>
            Payment is due immediately upon completion of the service. We accept Zelle and cash. No
            advance deposit is required.
          </p>

          <h2 id="cancellation-rescheduling" className="scroll-mt-24">
            4. Cancellation &amp; Rescheduling
          </h2>
          <p>
            Please notify us by text at{" "}
            <a
              href={smsHref()}
              onClick={onSmsClick("terms_cancellation")}
              className="font-semibold text-primary underline underline-offset-2 hover:text-gold-deep"
            >
              {company.smsDisplay}
            </a>{" "}
            at least 24 hours before your scheduled appointment. Cancellations and rescheduling with
            at least 24 hours&apos; notice are free. Changes made with less than 24 hours&apos;
            notice are subject to a $40 fee. Emergency situations are reviewed individually.
          </p>

          <h2>5. Missed Appointments &amp; Property Access</h2>
          <p>
            Please arrange safe and timely access to the property. If our team arrives and cannot
            access the property, a $40 trip fee applies. Cancellation and trip fees will not be
            combined for the same appointment.
          </p>

          <h2>6. Stain &amp; Odor Removal</h2>
          <p>
            We use professional equipment and solutions to achieve the best possible results. Some
            stains, odors, discoloration, and existing damage may remain. Complete stain or odor
            removal cannot be guaranteed.
          </p>

          <h2>7. Furniture &amp; Belongings</h2>
          <p>
            We do not move furniture. Please move items in advance if you wish to have the areas
            beneath or behind them cleaned, and remove fragile or valuable belongings from service
            areas.
          </p>

          <h2>8. Cleaning Supplies &amp; Equipment</h2>
          <p>
            {company.name} provides all necessary cleaning products, supplies, and professional
            equipment. Customers who prefer specific products must provide them before the scheduled
            service. Customer-provided products are subject to suitability and safety assessment.
          </p>

          <h2>9. Utilities &amp; Safe Working Conditions</h2>
          <p>
            Customers must provide safe access and suitable electrical outlets when required. Please
            secure pets in a safe area during service and notify us of special concerns or
            pre-existing damage.
          </p>

          <h2>10. Before-and-After Documentation</h2>
          <p>
            Photographs may be taken for documentation and quality control. Promotional use requires
            separate, voluntary customer permission. See our{" "}
            <Link
              to="/privacy-policy"
              className="font-semibold text-primary underline underline-offset-2 hover:text-gold-deep"
            >
              Privacy Policy
            </Link>{" "}
            for full details.
          </p>

          <h2>11. Customer Satisfaction</h2>
          <p>
            Please report any service concerns preferably within 24 hours of completion so we can
            promptly review them and determine an appropriate solution.
          </p>

          <h2>12. Same-Day Service</h2>
          <p>
            Same-day appointments may be available upon request, depending on scheduling, location,
            and service requirements.
          </p>

          {/* TODO (Promotion — NOT published yet, pending client confirmation):
              If the client decides to launch the New Customer Promotion on the frontend,
              add this section here (and update Minimum Service Charge above):

              <h2>13. New Customer Promotion</h2>
              <p>
                New customers receive 10% off their first cleaning service, including residential,
                commercial, carpet and upholstery cleaning.
              </p>
          */}

          <h2>13. Contact</h2>
          <p>
            Questions about an estimate, appointment, or these service terms? Text{" "}
            <a
              href={smsHref()}
              onClick={onSmsClick("terms_contact")}
              className="font-semibold text-primary underline underline-offset-2 hover:text-gold-deep"
            >
              {company.smsDisplay}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${company.contactEmail}`}
              className="font-semibold text-primary underline underline-offset-2 hover:text-gold-deep"
            >
              {company.contactEmail}
            </a>
            . Serving {company.city}, {company.region} and surrounding areas.
          </p>
        </article>
      </Section>
    </>
  );
}
