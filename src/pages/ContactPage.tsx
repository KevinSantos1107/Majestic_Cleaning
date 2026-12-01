import { MessageSquareText } from "lucide-react";
import { company } from "@/data/company";
import { SeoHead } from "@/lib/seo";
import { smsHref, onSmsClick } from "@/lib/sms";
import { breadcrumbLd } from "@/components/site/Breadcrumbs";
import { EstimateForm } from "@/components/site/EstimateForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";

export function ContactPage() {
  const crumbs = [{ label: "Contact" }];
  return (
    <>
      <SeoHead
        title="Get a Free Estimate | Majestic Cleaning Services Atlanta"
        description="Request a free cleaning estimate from Majestic Cleaning Services in Atlanta, GA. Text us or send the estimate form with photos."
        path="/contact"
        schemas={[breadcrumbLd(crumbs, "/contact")]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Free estimate"
        title="Request a Free Estimate"
        intro="Tell us about your cleaning needs and we will contact you with a personalized estimate."
      />
      <Section tone="off">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Reveal variant="slide-left">
            <aside className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
                <MessageSquareText className="size-6 text-gold-deep" aria-hidden />
                <h2 className="mt-3 text-xl font-semibold">Text us</h2>
                <a
                  href={smsHref()}
                  onClick={onSmsClick("contact_aside")}
                  className="mt-2 block text-lg font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {company.smsDisplay}
                </a>
                <p className="mt-1 text-sm text-muted-foreground">
                  Text messages only — we do not accept phone calls on this number.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6 text-sm leading-relaxed text-ink shadow-xs">
                <p className="font-semibold text-primary">Helpful tip</p>
                <p className="mt-1">
                  Attaching photos of your rooms, carpet, or upholstery helps us prepare a faster,
                  more accurate estimate.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6 text-sm leading-relaxed text-ink shadow-xs">
                <p className="font-semibold text-primary">Same-Day Availability</p>
                <p className="mt-1">Same-day appointments may be available upon request.</p>
              </div>
            </aside>
          </Reveal>
          <Reveal variant="slide-right">
            <EstimateForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
