import { company } from "@/data/company";
import { openCookiePreferences } from "@/lib/consent";
import { SeoHead } from "@/lib/seo";
import { smsHref, onSmsClick } from "@/lib/sms";
import { breadcrumbLd } from "@/lib/structured-data";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";

export function PrivacyPolicyPage() {
  const crumbs = [{ label: "Privacy Policy" }];
  return (
    <>
      <SeoHead
        title="Privacy Policy & Cookie Notice | Majestic Cleaning Services"
        description="How Majestic Cleaning Services collects, uses, protects, and stores information, photographs, SMS inquiries, and cookies."
        path="/privacy-policy"
        noindex
        schemas={[breadcrumbLd(crumbs, "/privacy-policy")]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Legal & Privacy"
        title="Privacy Policy & Cookie Notice"
        intro="Effective as of the official launch of this website."
      />
      <Section>
        <article className="mx-auto max-w-3xl space-y-6 break-words leading-relaxed text-ink [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold">
          <h2>1. Introduction</h2>
          <p>
            {company.name} respects your privacy. This Privacy Policy explains how we collect, use,
            store, and protect information when you visit our website, request an estimate, contact
            us, or receive cleaning services in {company.city}, {company.region} and surrounding
            areas.
          </p>

          <h2>2. Information We Collect</h2>
          <p>
            We may collect your name, phone number, email address (optional), service address or ZIP
            code, requested services, appointment preferences, messages, and photographs voluntarily
            submitted for estimates.
          </p>
          <p>
            When consented, technical information may include your device type, browser, approximate
            location, and website interactions.
          </p>

          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Respond to inquiries and prepare cleaning estimates.</li>
            <li>Schedule, confirm, and deliver requested cleaning services.</li>
            <li>Communicate appointment updates and provide customer support.</li>
            <li>Maintain internal service and payment records.</li>
            <li>Improve our website, customer experience, and service quality.</li>
            <li>
              Send promotional emails only to customers who voluntarily choose to receive them.
            </li>
          </ul>

          <h2>4. Information Sharing</h2>
          <p>
            We do not sell, rent, or trade your personal information. We may share necessary
            information only with authorized staff, contractors, and trusted operational service
            providers that support our website and business operations — such as website hosting
            (Hostinger) and transactional email delivery for estimate requests (Resend) — or when
            disclosure is required by law.
          </p>

          <h2>5. Customer Photographs</h2>
          <p>
            Before-and-after photographs may be taken for service documentation and quality control.
            We obtain separate, voluntary permission before using any customer photographs for
            advertising, social media, or other promotional purposes.
          </p>
          <p>
            We avoid publishing identifying details, such as customer names, street addresses,
            faces, personal documents, family photographs, and location metadata. Declining
            marketing permission never affects your cleaning service.
          </p>

          <h2>6. Payment Information</h2>
          <p>
            We accept Zelle and cash. We do not request banking passwords or credit card details
            through our website. Any third-party payment services you choose to use are governed by
            their own privacy policies and security practices.
          </p>

          <h2>7. Cookies, Local Storage &amp; Analytics</h2>
          <p>We separate website storage and measurement tools into clear categories:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Strictly Necessary Storage:</strong> We store your cookie consent preference
              in your browser (<code>localStorage</code>) so the site remembers your choice and
              keeps essential security and form functionality working.
            </li>
            <li>
              <strong>Analytics (Google Analytics 4 &amp; Google Tag Manager):</strong> Loaded only
              after you grant analytics consent in our cookie banner to measure website traffic,
              interactions (such as SMS button clicks and estimate requests), and performance.
            </li>
            <li>
              <strong>Advertising Measurement (Google Ads &amp; Meta Pixel):</strong> Loaded only
              after you grant marketing consent in our cookie banner when advertising campaigns are
              active.
            </li>
          </ul>
          <p>
            We also use Google Search Console to monitor aggregate search visibility; it does not
            place tracking cookies on your browser. Visitors may manage cookie preferences at any
            time through our website controls or browser settings. Learn more at{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-2 hover:text-gold-deep"
            >
              Google Privacy Policy
            </a>{" "}
            and{" "}
            <a
              href="https://www.facebook.com/privacy/policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-2 hover:text-gold-deep"
            >
              Meta Privacy Policy
            </a>
            .
          </p>
          <div>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="rounded-md border border-primary px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
            >
              Update Cookie Preferences
            </button>
          </div>

          <h2>8. Text Messaging (SMS) &amp; Email Communications</h2>
          <p>
            Our primary contact channel is text messaging (SMS). By texting{" "}
            <a
              href={smsHref()}
              onClick={onSmsClick("privacy_policy")}
              className="font-semibold text-primary underline underline-offset-2 hover:text-gold-deep"
            >
              {company.smsDisplay}
            </a>{" "}
            or submitting your phone number through our estimate form, you consent to receive text
            messages from {company.name} regarding your estimate, scheduling, and customer support.
            Message and data rates may apply. You may opt out at any time by replying{" "}
            <strong>STOP</strong> (or reply <strong>HELP</strong> for assistance). Mobile opt-in and
            SMS consent information will never be shared with third parties or affiliates for
            marketing purposes.
          </p>
          <p>
            We may contact you regarding your service request, estimate, appointment, or customer
            support. Customers who voluntarily subscribe to promotional communications may receive
            promotional emails, special offers, and cleaning tips. You may unsubscribe at any time
            using the unsubscribe option in our marketing emails. Promotional consent is completely
            optional and is not a condition of service.
          </p>

          <h2>9. Data Security &amp; Retention</h2>
          <p>
            Estimate submissions are transmitted over HTTPS and protected with server-side input and
            file validation. We maintain customer records and service photographs in
            restricted-access business storage, and photographs approved for marketing are stored
            separately from private service records.
          </p>
          <p>
            We take reasonable administrative and technical measures to protect personal information
            and retain it only as long as needed for business operations, service records, and
            applicable legal obligations.
          </p>

          <h2>10. Your Privacy Choices</h2>
          <p>
            You may contact us at any time to request access to, correction of, or deletion of your
            personal information, subject to applicable legal and business recordkeeping
            requirements.
          </p>

          <h2>11. Third-Party Websites</h2>
          <p>
            Our website may link to external websites or social media platforms (such as Google
            Business, Facebook, or Instagram). Their privacy practices are governed by their own
            privacy policies.
          </p>

          <h2>12. Children&apos;s Privacy</h2>
          <p>
            Our website and cleaning services are intended for adults. We do not knowingly collect
            personal information directly from children under 13.
          </p>

          <h2>13. Updates &amp; Contact</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our practices
            or website. Any revised effective date will appear at the top of this page.
          </p>
          <p>
            Questions or privacy requests? Text{" "}
            <a
              href={smsHref()}
              onClick={onSmsClick("privacy_rights")}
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
