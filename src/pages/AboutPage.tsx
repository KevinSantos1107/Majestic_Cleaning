import { MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { company } from "@/data/company";
import { SeoHead } from "@/lib/seo";
import { breadcrumbNode, localBusinessNode, schemaGraph, webPageNode } from "@/lib/structured-data";
import { useTactileTap } from "@/lib/use-tactile-tap";
import { cn } from "@/lib/utils";
import { Credibility } from "@/components/site/Credibility";
import { CrownMotif } from "@/components/site/CrownMotif";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, Section } from "@/components/site/Section";
import { SmsButton } from "@/components/site/SmsButton";

const STORY_PILLARS = [
  { label: "Homes & Businesses", icon: Sparkles },
  { label: "Detail-First Care", icon: ShieldCheck },
  { label: "Greater Atlanta", icon: MapPin },
] as const;

const COMMITMENTS = [
  {
    title: "Residential & Commercial",
    text: "Tailored routines for lived-in homes, move-ins, and active workspaces.",
  },
  {
    title: "Carpet & Upholstery Care",
    text: "Expanded specialty cleaning with professional-grade extraction equipment.",
  },
  {
    title: "Direct SMS Concierge",
    text: "Fast, clear communication by text — no call centers or automated queues.",
  },
] as const;

export function AboutPage() {
  const crumbs = [{ label: "About Us" }];
  const { triggerTap, isTapped } = useTactileTap();

  return (
    <>
      <SeoHead
        title="About Us | Majestic Cleaning Services Atlanta"
        description="Six years of reliable, detail-oriented cleaning in Greater Atlanta — now offering carpet, upholstery, and commercial cleaning."
        path="/about-us"
        schemas={[
          schemaGraph(
            webPageNode({
              type: "AboutPage",
              path: "/about-us",
              name: "About Us | Majestic Cleaning Services Atlanta",
              description:
                "Six years of reliable, detail-oriented cleaning in Greater Atlanta — now offering carpet, upholstery, and commercial cleaning.",
            }),
            localBusinessNode(),
            breadcrumbNode(crumbs, "/about-us"),
          ),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow={company.slogan}
        title="About Majestic Cleaning Services"
        intro={`${company.expansionTitle} ${company.expansionText}`}
      />
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal
            variant="slide-left"
            className="mx-auto w-full max-w-2xl min-w-0 lg:col-span-6 lg:max-w-none"
          >
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              A Legacy of Care, A Commitment to Excellence
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ink sm:mt-8 sm:text-lg">
              <p>
                For six years, Majestic Cleaning Services has been dedicated to providing reliable,
                detail-oriented residential cleaning services throughout the Greater Atlanta area.
              </p>
              <p>
                Building on that experience, we have expanded our offerings to include professional
                carpet, upholstery, and commercial cleaning.
              </p>
              <p>
                Our commitment remains the same: exceptional care, professionalism and results you
                can trust.
              </p>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-border/80 pt-6 sm:grid-cols-3">
              {STORY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li
                    key={pillar.label}
                    className="flex items-center gap-2.5 rounded-xl border border-border/75 bg-secondary/45 px-3 py-2.5"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-background text-gold-deep shadow-2xs">
                      <Icon className="size-3.5" aria-hidden />
                    </span>
                    <span className="min-w-0 text-xs font-semibold leading-snug text-primary">
                      {pillar.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal
            variant="slide-right"
            className="mx-auto w-full max-w-2xl min-w-0 lg:col-span-6 lg:max-w-none"
          >
            <div
              onClick={() => triggerTap("about-craft")}
              className={cn(
                "majestic-animated-gradient group relative touch-manipulation overflow-hidden rounded-2xl border p-6 text-primary-foreground transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.99] motion-reduce:transition-none sm:p-8",
                isTapped("about-craft")
                  ? "-translate-y-0.5 border-gold shadow-[0_24px_56px_-18px_rgba(16,29,53,0.45)]"
                  : "border-gold/35 shadow-soft hover:border-gold/70",
              )}
            >
              {/* Subtle geometric accents */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full border border-gold/20"
              >
                <div className="absolute inset-4 rounded-full border border-dashed border-gold/15" />
              </div>

              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-primary/50 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-xs">
                  <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                  Our Standard
                </span>
                <span
                  aria-hidden
                  className="flex size-10 items-center justify-center rounded-full border border-gold/40 bg-primary/70 text-gold"
                >
                  <CrownMotif className="size-4.5" />
                </span>
              </div>

              <h3 className="relative mt-5 font-serif text-2xl font-medium leading-snug text-primary-foreground sm:text-3xl">
                Built on Trust, Detail &amp; Consistency
              </h3>

              <ul className="relative mt-6 space-y-3.5">
                {COMMITMENTS.map((item, idx) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-xl border border-primary-foreground/12 bg-navy-soft/55 px-4 py-3.5 backdrop-blur-xs"
                  >
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-primary/70 text-xs font-semibold tabular-nums text-gold">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-serif text-base font-medium text-primary-foreground">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-primary-foreground/78 sm:text-sm">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>
      <Section tone="off">
        <Credibility />
        <Reveal variant="fade-up" className="mt-10 text-center">
          <SmsButton location="about" variant="navy" />
        </Reveal>
      </Section>
      <CtaBanner />
    </>
  );
}
