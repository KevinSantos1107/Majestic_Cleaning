import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { faqs } from "@/data/faq";
import { SeoHead } from "@/lib/seo";
import { breadcrumbNode, faqNode, schemaGraph, webPageNode } from "@/lib/structured-data";
import { CrownMotif } from "@/components/site/CrownMotif";
import { CtaBanner } from "@/components/site/CtaBanner";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SmsButton } from "@/components/site/SmsButton";

export function FaqPage() {
  const crumbs = [{ label: "FAQ" }];
  return (
    <>
      <SeoHead
        title="FAQ | Majestic Cleaning Services Atlanta"
        description="Answers to common questions about carpet, upholstery, house and commercial cleaning with Majestic in Atlanta, GA."
        path="/faq"
        schemas={[
          schemaGraph(
            webPageNode({
              path: "/faq",
              name: "FAQ | Majestic Cleaning Services Atlanta",
              description:
                "Answers to common questions about carpet, upholstery, house and commercial cleaning with Majestic in Atlanta, GA.",
            }),
            faqNode(faqs),
            breadcrumbNode(crumbs, "/faq"),
          ),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Help"
        title="Frequently Asked Questions"
        intro="Can't find your answer? Send us a text — we're happy to help."
      />
      <Section>
        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          <Reveal variant="fade-up" className="min-w-0 md:sticky md:top-24 md:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-primary bg-[radial-gradient(circle_at_12%_14%,rgba(216,191,143,0.22),transparent_55%),radial-gradient(circle_at_88%_86%,rgba(43,72,122,0.72),transparent_60%)] p-5 text-primary-foreground shadow-soft sm:p-6 xl:p-8">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/35 bg-primary/50 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-xs">
                  <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  <span className="truncate">Still Have Questions?</span>
                </span>
                <div
                  aria-hidden
                  className="pointer-events-none hidden size-10 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-white/8 text-gold/80 backdrop-blur-md sm:flex md:hidden lg:flex xl:size-11"
                >
                  <CrownMotif className="size-4.5" />
                </div>
              </div>

              <h2 className="mt-5 font-serif text-3xl font-medium leading-[1.14] text-primary-foreground sm:text-4xl">
                Ready for a Spotless Space?
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-primary-foreground/82 sm:text-base">
                Text us a quick question or photos of your rooms, carpets, or upholstery — we reply
                directly with honest answers and a clear, free estimate.
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <SmsButton
                  location="faq_page_cta"
                  className="w-full justify-center transition-transform duration-200 hover:-translate-y-0.5"
                />
                <Link
                  to="/contact"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-primary-foreground/30 bg-primary/35 px-6 py-3 text-sm font-semibold text-primary-foreground backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/70 hover:bg-primary/55"
                >
                  Request Online Estimate <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>

              <ul className="mt-7 space-y-2 border-t border-primary-foreground/15 pt-5 text-xs text-primary-foreground/78">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-3.5 shrink-0 text-gold" aria-hidden />
                  <span>6+ years serving Greater Atlanta homes &amp; offices</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-3.5 shrink-0 text-gold" aria-hidden />
                  <span>Direct SMS responses with zero obligation</span>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal variant="fade-up" delay={60} className="min-w-0 space-y-5 md:col-span-7">
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
