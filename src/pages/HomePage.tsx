import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Shield,
  Sparkles,
  Wrench,
} from "lucide-react";
import hero from "@/assets/hero-living-room.jpg";
import { company } from "@/data/company";
import { faqs } from "@/data/faq";
import { activeAreas } from "@/data/service-areas";
import { services } from "@/data/services";
import { SeoHead } from "@/lib/seo";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Credibility } from "@/components/site/Credibility";
import { CtaBanner } from "@/components/site/CtaBanner";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { Reveal, type RevealVariant } from "@/components/site/Reveal";
import { ReviewsList } from "@/components/site/Reviews";
import { Heading, Section } from "@/components/site/Section";
import { ServiceCards } from "@/components/site/ServiceCards";
import { SmsButton } from "@/components/site/SmsButton";

const why = [
  {
    t: "Six years of experience",
    d: "An established company with six years of professional cleaning in the Greater Atlanta area.",
    icon: Shield,
    variant: "slide-left" as RevealVariant,
  },
  {
    t: "Professional-grade equipment",
    d: "The right tools for each job, from everyday cleaning to carpets and upholstery.",
    icon: Wrench,
    variant: "fade-up" as RevealVariant,
  },
  {
    t: "Attention to detail",
    d: "We focus on the corners, edges and finishes that make a space feel truly clean.",
    icon: Sparkles,
    variant: "scale-in" as RevealVariant,
  },
  {
    t: "Reliable & personalized",
    d: "Service shaped around your home or business, with clear communication by text.",
    icon: CheckCircle2,
    variant: "slide-right" as RevealVariant,
  },
];

export function HomePage() {
  return (
    <>
      <SeoHead
        title="Carpet, Upholstery & House Cleaning in Atlanta, GA | Majestic"
        description="Majestic Cleaning Services: 6 years of professional cleaning in Atlanta, GA. Carpet, upholstery, house, deep, move-in/out, post-construction and commercial cleaning."
        path="/"
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: company.name,
            slogan: company.slogan,
            areaServed: activeAreas().map((a) => a.name),
            makesOffer: services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.name },
            })),
          },
          { "@context": "https://schema.org", "@type": "WebSite", name: company.name },
        ]}
      />

      <section
        id="hero-section"
        className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden bg-primary max-md:min-h-[max(calc(100svh-4.5rem),36.5rem)]"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(191,169,114,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(27,45,79,0.9),transparent_60%)]"
          aria-hidden
        />
        <img
          src={hero}
          alt=""
          width={1600}
          height={1008}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 size-full object-cover object-center opacity-40 max-md:bottom-auto max-md:h-[66%] max-md:object-[62%_32%] max-md:opacity-95 max-md:[mask-image:linear-gradient(180deg,black_0%,black_38%,transparent_95%)] md:opacity-10"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,29,53,0.16)_0%,rgba(16,29,53,0.28)_26%,rgba(16,29,53,0.66)_48%,rgba(16,29,53,0.92)_68%,rgba(16,29,53,0.98)_100%)] md:hidden"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_40%_at_78%_14%,rgba(191,169,114,0.20),transparent_65%),radial-gradient(ellipse_80%_32%_at_50%_76%,rgba(191,169,114,0.09),transparent_70%)] md:hidden"
          aria-hidden
        />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-10 max-md:items-end max-md:pt-[clamp(4.5rem,18svh,12rem)] max-md:pb-3 sm:px-6 md:py-10 lg:py-12">
          <div className="grid w-full items-center gap-7 md:grid-cols-12 md:gap-8 lg:gap-12">
            <div className="max-md:min-w-0 md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy-soft/80 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-xs max-md:border-gold/45 max-md:bg-primary/65 max-md:px-3 max-md:py-1 max-md:text-[0.65rem] max-md:backdrop-blur-md sm:text-xs">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                {company.slogan}
              </div>

              <h1 className="mt-5 font-serif text-[2.1rem] font-medium leading-[1.12] tracking-[-0.02em] text-primary-foreground max-md:mt-[clamp(0.75rem,2svh,1.25rem)] max-md:text-[2rem] max-md:leading-[1.1] sm:text-5xl lg:text-[3.25rem] xl:text-[3.7rem]">
                Carpet, Upholstery &amp; House Cleaning in{" "}
                <span className="font-normal italic text-gold max-md:text-[#E5CF95] max-md:drop-shadow-[0_1px_12px_rgba(191,169,114,0.28)]">
                  Atlanta, GA
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/85 max-md:mt-[clamp(0.625rem,1.6svh,1rem)] max-md:text-[0.9375rem] max-md:leading-[1.55] sm:mt-5 lg:text-[1.0625rem]">
                For six years, Majestic Cleaning Services has kept Atlanta homes and businesses
                spotless.
                <span className="hidden md:inline"> {company.expansionText}</span>
              </p>

              <div className="mt-7 flex flex-col gap-3 max-md:mt-[clamp(1rem,2.6svh,1.625rem)] max-md:gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <SmsButton
                  location="hero"
                  className="rounded-full px-7 py-3.5 text-sm shadow-soft max-md:min-h-12 max-md:w-full max-md:text-[0.9375rem] max-md:shadow-[0_10px_28px_-6px_rgba(191,169,114,0.45)] sm:text-base"
                />
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/35 bg-navy-soft/50 px-6 py-3.5 text-sm font-semibold text-primary-foreground backdrop-blur-xs transition-colors hover:border-gold/60 hover:bg-primary-foreground/10 max-md:min-h-11 max-md:w-full max-md:border-primary-foreground/20 max-md:bg-transparent max-md:py-2.5 max-md:font-medium max-md:text-primary-foreground/85 max-md:backdrop-blur-none sm:text-base"
                >
                  Explore Services <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>

              <div className="mt-4 flex max-w-full items-center justify-center rounded-full border border-gold/25 bg-navy-soft/55 px-3 py-2 text-center text-[0.6875rem] font-medium tracking-[0.01em] text-primary-foreground/90 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md max-md:mt-[clamp(0.875rem,2.2svh,1.375rem)] max-[390px]:px-2.5 max-[390px]:text-[0.625rem] md:hidden">
                <p className="inline-flex max-w-full items-center gap-1.5 truncate whitespace-nowrap max-[390px]:gap-1">
                  <CheckCircle2
                    className="size-3.5 shrink-0 text-gold max-[390px]:size-3"
                    aria-hidden
                  />
                  <span>
                    6+ Years in Atlanta{" "}
                    <span className="mx-1 text-gold/70 max-[390px]:mx-0.5" aria-hidden>
                      ·
                    </span>{" "}
                    Homes &amp; Offices{" "}
                    <span className="mx-1 text-gold/70 max-[390px]:mx-0.5" aria-hidden>
                      ·
                    </span>{" "}
                    Free SMS
                  </span>
                </p>
              </div>

              <div className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-primary-foreground/75 md:flex lg:mt-7">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-gold" aria-hidden />6 Years Experience
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-gold" aria-hidden />
                  Residential &amp; Commercial
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-gold" aria-hidden />
                  Free SMS Estimates
                </span>
              </div>
            </div>

            <div className="hidden md:col-span-5 md:block">
              <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-navy-soft shadow-[0_24px_60px_-16px_rgba(0,0,0,0.5)]">
                <div className="aspect-[4/5] lg:aspect-[5/6] max-h-[460px] w-full">
                  <img
                    src={hero}
                    alt="Clean, bright modern Atlanta living room cared for by Majestic Cleaning Services"
                    width={1600}
                    height={1008}
                    fetchPriority="high"
                    className="size-full object-cover object-center"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/85 via-primary/15 to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl border border-primary-foreground/15 bg-primary/85 p-3 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:p-3.5">
                  <div className="min-w-0">
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold">
                      Now Offering
                    </p>
                    <p className="truncate font-serif text-sm font-medium text-primary-foreground sm:text-base">
                      Carpet &amp; Upholstery Cleaning
                    </p>
                  </div>
                  <Link
                    to="/services/carpet-cleaning"
                    aria-label="Explore Carpet Cleaning"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold text-primary transition-transform hover:scale-105"
                  >
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center pb-3 pt-1 md:hidden">
          <a
            href="#now-offering"
            aria-label="Scroll to explore services"
            className="inline-flex flex-col items-center gap-0.5 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-primary-foreground/55 transition-colors hover:text-gold"
          >
            <span>Scroll to explore</span>
            <ChevronDown
              className="size-3.5 text-gold/80 animate-bounce motion-reduce:animate-none"
              aria-hidden
            />
          </a>
        </div>

        <div className="relative hidden border-t border-primary-foreground/10 bg-primary/80 md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 text-[0.7rem] font-medium tracking-wide text-primary-foreground/70 sm:px-6 sm:text-xs">
            <span>Greater Atlanta, GA · Text-First Concierge</span>
            <Link to="/contact" className="font-semibold text-gold hover:underline">
              Prefer the online form? Request estimate →
            </Link>
          </div>
        </div>
      </section>

      <section
        id="now-offering"
        className="border-b border-border bg-secondary py-10 max-md:scroll-mt-18 max-md:py-12 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal variant="scale-in">
            <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-card p-6 shadow-soft sm:p-8 lg:p-10">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-gold" aria-hidden />
              <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
                <div className="pl-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold-deep">
                    <Sparkles className="size-3.5" aria-hidden />
                    Now Offering
                  </span>
                  <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                    {company.expansionTitle}
                  </h2>
                  <p className="mt-2 max-w-2xl text-ink">{company.expansionText}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-nowrap">
                  <Link
                    to="/services/carpet-cleaning"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft"
                  >
                    Carpet Cleaning <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <Link
                    to="/services/upholstery-cleaning"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
                  >
                    Upholstery Cleaning <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Section>
        <Reveal variant="fade-up" className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">
            Our Foundation
          </p>
          <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
            Built on Six Years of Trust in Atlanta
          </h2>
        </Reveal>
        <Credibility />
      </Section>

      <Section tone="off">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="slide-left">
            <Heading
              eyebrow="What we do"
              title="Our Cleaning Services"
              intro="Seven specialized services for homes and businesses across Atlanta — each delivered with the same care."
            />
          </Reveal>
          <Reveal variant="slide-right">
            <SmsButton location="services_section" variant="navy" />
          </Reveal>
        </div>
        <div className="mt-12">
          <ServiceCards />
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal variant="slide-left" className="lg:col-span-5">
            <Heading
              eyebrow="Before & After"
              title="See the Difference"
              intro="Drag the slider to compare how thorough care transforms a room. We'll be sharing photos from real Majestic jobs here soon."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <SmsButton location="before_after" />
              <Link
                to="/our-work"
                className="inline-flex items-center gap-2 rounded-md border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
              >
                Explore Our Work <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
          <Reveal variant="slide-right" className="lg:col-span-7">
            <BeforeAfter />
          </Reveal>
        </div>
      </Section>

      <Section tone="navy" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(191,169,114,0.14),transparent_55%)]"
          aria-hidden
        />
        <div className="relative">
          <Reveal variant="fade-up">
            <Heading
              light
              eyebrow="Why choose us"
              title="Why Choose Majestic?"
              intro="Thoughtful, dependable cleaning standards shaped around your home or workplace."
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, idx) => {
              const Icon = w.icon;
              return (
                <li key={w.t}>
                  <Reveal variant={w.variant} delay={idx * 80} className="h-full">
                    <div className="flex h-full flex-col justify-between rounded-xl border border-primary-foreground/15 bg-navy-soft/60 p-6 backdrop-blur-xs transition duration-300 hover:border-gold/60 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex size-10 items-center justify-center rounded-full border border-gold/50 bg-primary/50 text-gold">
                            <Icon className="size-4.5" aria-hidden />
                          </span>
                          <span className="font-serif text-xs font-semibold tracking-widest text-gold/75">
                            0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-5 text-xl font-semibold text-primary-foreground">
                          {w.t}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">
                          {w.d}
                        </p>
                      </div>
                      <span className="mt-6 block h-px w-10 bg-gold/50" aria-hidden />
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section tone="off">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal variant="slide-left" className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
              <div>
                <Heading
                  eyebrow="Our work"
                  title="A Gallery of Real Results"
                  intro="Our photo gallery of completed jobs, organized by service, is coming soon."
                />
                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  {services.slice(0, 4).map((s) => (
                    <div
                      key={s.slug}
                      className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border"
                    >
                      <img
                        src={s.image}
                        alt=""
                        loading="lazy"
                        width={400}
                        height={300}
                        className="size-full object-cover"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary/85 to-transparent px-2.5 py-1.5 text-[0.7rem] font-medium text-primary-foreground">
                        {s.name}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-2.5 text-[0.7rem] text-muted-foreground">
                  Illustrative service previews — client project photos coming soon.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/our-work"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft"
                >
                  Visit Our Work <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right" className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between">
              <Heading
                eyebrow="Reviews"
                title="What Our Customers Say"
                intro="Verified feedback from Atlanta homeowners and businesses."
              />
              <div className="mt-6 flex-1">
                <ReviewsList />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal variant="slide-left" className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-secondary/70 p-6 sm:p-8">
              <Heading
                eyebrow="Areas we serve"
                title="Proudly Serving Atlanta"
                intro="Based in Atlanta, GA. Text us your ZIP code to confirm service availability in your neighborhood."
              />
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {activeAreas().map((a) => (
                  <li
                    key={a.slug}
                    className="inline-flex items-center gap-2 rounded-full border border-gold bg-card px-4 py-2 text-sm font-semibold text-primary shadow-xs"
                  >
                    <MapPin className="size-4 text-gold-deep" aria-hidden />
                    {a.name}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/areas-we-serve"
                  className="inline-flex items-center gap-2 rounded-md border border-primary bg-card px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  All service areas <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right" className="lg:col-span-7">
            <Heading eyebrow="FAQ" title="Common Questions" />
            <div className="mt-6">
              <FaqAccordion items={faqs.slice(4, 8)} />
            </div>
            <Link
              to="/faq"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-gold-deep"
            >
              See all FAQs <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
