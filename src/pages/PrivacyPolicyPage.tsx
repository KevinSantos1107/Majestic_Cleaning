import { company } from "@/data/company";
import { openCookiePreferences } from "@/lib/consent";
import { SeoHead } from "@/lib/seo";
import { smsHref, onSmsClick } from "@/lib/sms";
import { breadcrumbLd } from "@/components/site/Breadcrumbs";
import { PageHero } from "@/components/site/PageHero";
import { PendingNote, Section } from "@/components/site/Section";

export function PrivacyPolicyPage() {
  const crumbs = [{ label: "Privacy Policy" }];
  return (
    <>
      <SeoHead
        title="Privacy Policy & Cookie Notice | Majestic Cleaning Services"
        description="How Majestic Cleaning Services collects, uses, protects, and stores information and cookies on this website."
        path="/privacy-policy"
        noindex
        schemas={[breadcrumbLd(crumbs, "/privacy-policy")]}
      />
      <PageHero crumbs={crumbs} title="Privacy Policy & Cookie Notice" />
      <Section>
        <article className="mx-auto max-w-3xl space-y-6 leading-relaxed text-ink [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold">
          <PendingNote>
            Draft for client legal review prior to publication. Final legal entity details and
            official contact email will be updated once confirmed by {company.name}.
          </PendingNote>

          <h2>1. Information We Collect</h2>
          <p>
            When you submit an estimate request through our website, we collect only the information
            you choose to provide: your full name, phone number, optional email address, ZIP code,
            selected cleaning service, room or area count (when applicable), preferred date,
            additional details, and any photos you upload.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>
            We use the information and photos you submit solely to review your request, prepare an
            accurate cleaning estimate, communicate with you regarding scheduling, and provide
            requested cleaning services. We do not sell, rent, or trade your personal information to
            third parties.
          </p>

          <h2>3. Data Processing, Email Delivery &amp; Storage</h2>
          <p>
            Our website is hosted on Vercel, and estimate form submissions (including uploaded
            photos) are transmitted securely over HTTPS to our serverless endpoint and delivered to
            our team via our transactional email provider (Resend). These infrastructure providers
            process data strictly on our behalf to operate this website and deliver your estimate
            request.
          </p>

          <h2>4. Cookies, Local Storage &amp; Analytics</h2>
          <p>We separate website storage and tracking into clear categories:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Strictly Necessary Storage:</strong> We store your cookie consent preference
              in your browser (`localStorage`) so the site remembers your choice and keeps core
              security and form functions working.
            </li>
            <li>
              <strong>Optional Analytics (GA4 / Google Tag Manager):</strong> Loaded only if you
              grant analytics consent in our cookie banner. Used to measure page visits, SMS button
              clicks, and confirmed estimate requests.
            </li>
            <li>
              <strong>Optional Marketing Tags (Meta Pixel / Google Ads):</strong> Loaded only if you
              grant marketing consent in our cookie banner.
            </li>
          </ul>
          <p>
            You can change or withdraw your cookie preferences at any time using the button below or
            the "Cookie Settings" link in the footer:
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

          <h2>5. Text Messages (SMS)</h2>
          <p>
            Our primary contact channel is text messaging (SMS). When you initiate a text message to{" "}
            <a
              href={smsHref()}
              onClick={onSmsClick("privacy_policy")}
              className="font-semibold text-primary underline"
            >
              {company.smsDisplay}
            </a>
            , your message is handled through your mobile carrier and our messaging service solely
            to respond to your inquiry.
          </p>

          <h2>6. Data Retention &amp; Security</h2>
          <p>
            We retain estimate inquiries and related correspondence only as long as necessary to
            fulfill your request, provide cleaning services, or comply with applicable legal
            obligations. We apply HTTPS encryption and server-side input and file validation to help
            safeguard submitted information.
          </p>

          <h2>7. Your Privacy Choices &amp; Contact</h2>
          <p>
            You may request access to, correction of, or deletion of the personal information you
            submitted through this site at any time by texting{" "}
            <a
              href={smsHref()}
              onClick={onSmsClick("privacy_rights")}
              className="font-semibold text-primary underline"
            >
              {company.smsDisplay}
            </a>
            .
          </p>
        </article>
      </Section>
    </>
  );
}
