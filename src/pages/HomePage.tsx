import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin, Shield, Sparkles, Wrench } from "lucide-react";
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
import { Eyebrow, Heading, Section } from "@/components/site/Section";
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
        className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden bg-primary"
      >
        <img
          src={hero}
          alt=""
          width={1600}
          height={1008}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-center opacity-50 sm:opacity-55"
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-primary/95 via-primary/80 to-primary/45 sm:from-primary sm:via-primary/80 sm:to-primary/25"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-primary/90 via-transparent to-primary/20"
          aria-hidden
        />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
          <div className="max-w-3xl">
            <Eyebrow light>{company.slogan}</Eyebrow>
            <h1 className="mt-4 text-3xl font-semibold leading-[1.08] text-primary-foreground sm:mt-5 sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
              Professional Carpet, Upholstery &amp; House Cleaning in Atlanta, GA
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/90 sm:mt-6 sm:text-lg">
              For six years, Majestic Cleaning Services has kept Atlanta homes and businesses
              spotless. {company.expansionText}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center">
              <SmsButton location="hero" className="px-7 py-3.5 text-base sm:py-4" />
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-primary-foreground/45 bg-primary/40 px-7 py-3.5 text-base font-semibold text-primary-foreground backdrop-blur-xs transition-colors hover:bg-primary-foreground/15 sm:py-4"
              >
                Explore Our Services <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-2 py-2 text-sm font-medium text-gold underline-offset-4 hover:underline sm:ml-2"
              >
                Or use estimate form
              </Link>
            </div>
          </div>
        </div>

        <div className="relative border-t border-primary-foreground/15 bg-primary/60 backdrop-blur-xs">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3.5 text-xs font-medium text-primary-foreground/85 sm:px-6 sm:text-sm">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />6 Years Experience
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                Atlanta, GA
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                Residential &amp; Commercial
              </span>
              <span className="hidden items-center gap-2 sm:inline-flex">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                Free SMS Estimates
              </span>
            </div>
            <span className="hidden text-xs uppercase tracking-[0.2em] text-gold md:inline">
              Scroll to explore
            </span>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary py-10 sm:py-12">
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
