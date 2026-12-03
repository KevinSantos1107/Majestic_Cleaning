import { MapPin, ShieldCheck, Sparkles } from "lucide-react";
import aboutTeamImg from "@/assets/about-team.jpg";
import { company } from "@/data/company";
import { SeoHead } from "@/lib/seo";
import { breadcrumbLd } from "@/lib/structured-data";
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

export function AboutPage() {
  const crumbs = [{ label: "About Us" }];
  const { triggerTap, isTapped } = useTactileTap();

  return (
    <>
      <SeoHead
        title="About Us | Majestic Cleaning Services Atlanta"
        description="Six years of reliable, detail-oriented cleaning in Greater Atlanta — now with professional carpet and upholstery cleaning."
        path="/about-us"
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: company.name,
            slogan: company.slogan,
          },
          breadcrumbLd(crumbs, "/about-us"),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow={company.slogan}
        title="About Majestic Cleaning Services"
        intro={`${company.expansionTitle} ${company.expansionText}`}
      />
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal
            variant="slide-left"
            className="order-2 mx-auto w-full max-w-2xl min-w-0 lg:order-none lg:col-span-6 lg:max-w-none"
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
                carpet and upholstery cleaning.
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

          <Reveal variant="slide-right" className="order-1 min-w-0 lg:order-none lg:col-span-6">
            <figure className="mx-auto w-full max-w-xl min-w-0 lg:max-w-none">
              <div
                onClick={() => triggerTap("about-team")}
                className="group relative touch-manipulation px-1.5 pt-2.5 sm:px-4 sm:pt-4"
              >
                {/* Geometric layer 1: subtle concentric orbital circles peeking top-left */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-1 -top-1 size-24 rounded-full border border-gold/40 transition-transform duration-500 ease-out group-hover:scale-105 sm:left-0 sm:top-0 sm:size-32"
                >
                  <div className="absolute inset-2.5 rounded-full border border-dashed border-gold/30" />
                </div>

                {/* Geometric layer 2: offset architectural rounded square matboard */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute bottom-10 left-5 right-0 top-6 rounded-[26px] border border-gold/40 bg-secondary/85 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-12 sm:left-9 sm:top-8 sm:rounded-[30px]",
                    isTapped("about-team")
                      ? "translate-x-1 translate-y-1"
                      : "group-hover:translate-x-1 group-hover:translate-y-1",
                  )}
                />

                {/* Geometric layer 3: frosted 2x2 gold dot grid tile anchored bottom-right */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute bottom-14 right-2 z-20 hidden size-12 items-center justify-center rounded-2xl border border-gold/35 bg-primary/90 shadow-soft backdrop-blur-md sm:flex"
                >
                  <div className="grid grid-cols-2 gap-1.5">
                    <span className="size-1.5 rounded-full bg-gold" />
                    <span className="size-1.5 rounded-full bg-gold/65" />
                    <span className="size-1.5 rounded-full bg-gold/65" />
                    <span className="size-1.5 rounded-full bg-gold" />
                  </div>
                </div>

                {/* Primary Portrait Frame */}
                <div
                  className={cn(
                    "relative z-10 overflow-hidden rounded-[22px] border bg-card p-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99] motion-reduce:transition-none sm:rounded-[26px] sm:p-2",
                    isTapped("about-team")
                      ? "-translate-y-1 border-gold shadow-[0_28px_60px_-20px_rgba(16,29,53,0.32)]"
                      : "border-primary/12 shadow-[0_24px_54px_-22px_rgba(16,29,53,0.24)] group-hover:-translate-y-1 group-hover:border-gold/70 group-hover:shadow-[0_28px_60px_-20px_rgba(16,29,53,0.32)]",
                  )}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[17px] bg-navy-soft sm:rounded-[20px]">
                    <img
                      src={aboutTeamImg}
                      alt="Illustrative portrait representing Majestic Cleaning Services professionals in a bright Greater Atlanta living room"
                      width={1200}
                      height={900}
                      loading="eager"
                      className="size-full object-cover object-[50%_15%] transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-primary/35 via-primary/5 to-transparent"
                    />

                    {/* Circular Navy & Gold Seal Emblem */}
                    <div
                      aria-hidden
                      className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full border border-gold/55 bg-primary/85 text-gold shadow-soft backdrop-blur-md transition-transform duration-500 group-hover:rotate-6 sm:right-4 sm:top-4 sm:size-11"
                    >
                      <CrownMotif className="size-4 sm:size-5" />
                    </div>
                  </div>
                </div>

                {/* Geometric layer 4: floating glass capsule overlapping bottom-left edge */}
                <div className="relative z-20 -mt-5 ml-2 mr-4 sm:-mt-7 sm:ml-6 sm:max-w-sm">
                  <div
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border bg-background/95 px-3.5 py-3 shadow-[0_18px_38px_-14px_rgba(16,29,53,0.22)] backdrop-blur-md transition-all duration-300 sm:gap-3.5 sm:px-4 sm:py-3.5",
                      isTapped("about-team")
                        ? "border-gold"
                        : "border-gold/45 group-hover:border-gold",
                    )}
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-gold ring-4 ring-gold/15">
                      <Sparkles className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-deep">
                        Craft &amp; Consistency
                      </p>
                      <p className="font-serif text-sm font-semibold leading-snug text-primary sm:text-base">
                        Dedicated Atlanta Cleaning Specialists
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <figcaption className="mt-3 px-2 text-xs text-muted-foreground sm:px-4">
                Illustrative team preview — official Majestic team portrait coming soon.
              </figcaption>
            </figure>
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
