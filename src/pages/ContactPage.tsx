import { ArrowUpRight, Camera, Clock, MessageSquareText, Star } from "lucide-react";
import { company } from "@/data/company";
import { socialLinks } from "@/data/social-links";
import { track } from "@/lib/analytics";
import { SeoHead } from "@/lib/seo";
import { smsHref, onSmsClick } from "@/lib/sms";
import { breadcrumbNode, schemaGraph, webPageNode } from "@/lib/structured-data";
import { useTactileTap } from "@/lib/use-tactile-tap";
import { cn } from "@/lib/utils";
import { EstimateForm } from "@/components/site/EstimateForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SocialLinksRow } from "@/components/site/SocialLinks";

export function ContactPage() {
  const crumbs = [{ label: "Contact" }];
  const { triggerTap, isTapped } = useTactileTap();
  const cardMotion =
    "rounded-xl border bg-card transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] touch-manipulation hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-soft active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";
  return (
    <>
      <SeoHead
        title="Get a Free Estimate | Majestic Cleaning Services Atlanta"
        description="Request a free cleaning estimate from Majestic Cleaning Services in Atlanta, GA. Text us or send the estimate form with photos."
        path="/contact"
        schemas={[
          schemaGraph(
            webPageNode({
              type: "ContactPage",
              path: "/contact",
              name: "Get a Free Estimate | Majestic Cleaning Services Atlanta",
              description:
                "Request a free cleaning estimate from Majestic Cleaning Services in Atlanta, GA. Text us or send the estimate form with photos.",
            }),
            breadcrumbNode(crumbs, "/contact"),
          ),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Free estimate"
        title="Request a Free Estimate"
        intro="Tell us about your cleaning needs and we will contact you with a personalized estimate."
      />
      <Section tone="off">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal
            variant="fade-up"
            className="mx-auto w-full max-w-2xl min-w-0 lg:col-span-8 lg:max-w-none"
          >
            <EstimateForm />
          </Reveal>

          <Reveal
            variant="fade-up"
            delay={60}
            className="mx-auto w-full max-w-2xl min-w-0 lg:sticky lg:top-24 lg:col-span-4 lg:max-w-none"
          >
            <aside
              aria-label="Direct text and estimate notes"
              className="space-y-4 md:grid md:grid-cols-2 md:items-start md:gap-4 md:space-y-0 lg:block lg:space-y-4"
            >
              <div
                onClick={() => triggerTap("text")}
                className={cn(
                  cardMotion,
                  "p-5",
                  isTapped("text")
                    ? "-translate-y-0.5 border-gold shadow-soft"
                    : "border-border shadow-xs",
                )}
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">
                  <MessageSquareText className="size-4 shrink-0" aria-hidden />
                  <span>Prefer to text?</span>
                </div>
                <h2 className="mt-2 text-lg font-semibold text-primary">Text us directly</h2>
                <a
                  href={smsHref()}
                  onClick={onSmsClick("contact_aside")}
                  className="mt-1.5 inline-block text-base font-semibold text-primary underline decoration-gold/70 underline-offset-4 transition-colors hover:text-gold-deep"
                >
                  {company.smsDisplay}
                </a>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Text messages only — we do not accept phone calls on this number.
                </p>
              </div>

              <div
                onClick={() => triggerTap("notes")}
                className={cn(
                  cardMotion,
                  "divide-y divide-border/70 bg-background/85 px-5 py-1",
                  isTapped("notes")
                    ? "-translate-y-0.5 border-gold shadow-soft"
                    : "border-border/80 shadow-xs",
                )}
              >
                <div className="flex items-start gap-3 py-4">
                  <Camera className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden />
                  <div className="min-w-0 text-xs leading-relaxed text-ink">
                    <p className="font-semibold text-primary">Helpful tip</p>
                    <p className="mt-0.5 text-muted-foreground">
                      Attaching photos of your rooms, carpet, or upholstery helps us prepare a
                      faster, more accurate estimate.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-4">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden />
                  <div className="min-w-0 text-xs leading-relaxed text-ink">
                    <p className="font-semibold text-primary">Same-Day Availability</p>
                    <p className="mt-0.5 text-muted-foreground">
                      Same-day appointments may be available upon request.
                    </p>
                  </div>
                </div>
              </div>

              <div
                onClick={() => triggerTap("social")}
                className={cn(
                  cardMotion,
                  "p-5 md:col-span-2 lg:col-span-1",
                  isTapped("social")
                    ? "-translate-y-0.5 border-gold shadow-soft"
                    : "border-border shadow-xs",
                )}
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">
                  <Star className="size-4 shrink-0 fill-gold text-gold-deep" aria-hidden />
                  <span>Follow &amp; Reviews</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  See recent cleaning results on Instagram and Facebook, or read our 5.0-star Google
                  reviews.
                </p>
                <SocialLinksRow variant="light" showLabels includeGoogle className="mt-3.5" />
                {socialLinks.googleReviewUrl && (
                  <a
                    href={socialLinks.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      track("social_click", { network: "Google Review Form" });
                    }}
                    className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-primary underline decoration-gold/70 underline-offset-4 transition-colors hover:text-gold-deep"
                  >
                    <span>Already a customer? Leave a Google review</span>
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                )}
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
