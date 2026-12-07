import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Shield,
  Sparkles,
  Wrench,
} from "lucide-react";
import hero from "@/assets/hero-living-room.webp";
import { company } from "@/data/company";
import { faqs } from "@/data/faq";
import { reviewSummary } from "@/data/reviews";
import { activeAreas, featuredAreas } from "@/data/service-areas";
import { services } from "@/data/services";
import { socialLinks } from "@/data/social-links";
import { SeoHead } from "@/lib/seo";
import { getCanonicalUrl } from "@/lib/seo-utils";
import { useTactileTap } from "@/lib/use-tactile-tap";
import { cn } from "@/lib/utils";
import { Credibility } from "@/components/site/Credibility";
import { CtaBanner } from "@/components/site/CtaBanner";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { HomeBeforeAfter } from "@/components/site/HomeBeforeAfter";
import { Reveal } from "@/components/site/Reveal";
import { ResponsiveImage } from "@/components/site/ResponsiveImage";
import { ReviewsList } from "@/components/site/Reviews";
import { ScrollManifesto } from "@/components/site/ScrollManifesto";
import { Heading, Section } from "@/components/site/Section";
import { ServiceCards } from "@/components/site/ServiceCards";
import { SmsButton } from "@/components/site/SmsButton";

const HOME_GALLERY = [
  {
    slug: "carpet-cleaning",
    name: "Carpet",
    src: "/images/work/home/carpet-result.webp",
    alt: "Freshly extracted and groomed carpet in an Atlanta bedroom",
  },
  {
    slug: "regular-house-cleaning",
    name: "House",
    src: "/images/work/home/house-result.webp",
    alt: "Open-plan living room and kitchen maintained by Majestic Cleaning Services",
  },
  {
    slug: "deep-cleaning",
    name: "Deep Clean",
    src: "/images/work/home/deep-result.webp",
    alt: "Spotless stainless steel gas oven after detailed deep cleaning",
  },
  {
    slug: "move-in-move-out-cleaning",
    name: "Move-In / Out",
    src: "/images/work/home/moveout-result.webp",
    alt: "Clean empty open-plan kitchen and dining area ready for move-in",
  },
] as const;

const why = [
  {
    t: "Six years of experience",
    d: "An established company with six years of professional cleaning in the Greater Atlanta area.",
    icon: Shield,
  },
  {
    t: "Professional-grade equipment",
    d: "The right tools for each job, from everyday cleaning to carpets and upholstery.",
    icon: Wrench,
  },
  {
    t: "Attention to detail",
    d: "We focus on the corners, edges and finishes that make a space feel truly clean.",
    icon: Sparkles,
  },
  {
    t: "Reliable & personalized",
    d: "Service shaped around your home or business, with clear communication by text.",
    icon: CheckCircle2,
  },
];

export function HomePage() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const { triggerTap, isTapped } = useTactileTap();

  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl || typeof window === "undefined") return;

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    if (typeof Element !== "undefined" && typeof Element.prototype.animate === "function") {
      const items = heroEl.querySelectorAll<HTMLElement>("[data-hero-stagger]");
      items.forEach((el, idx) => {
        el.animate(
          [
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 680,
            delay: idx * 65,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        );
      });

      const showcaseImg = heroEl.querySelector<HTMLElement>("[data-hero-showcase-img]");
      showcaseImg?.animate(
        [
          { opacity: 0.72, filter: "blur(6px)", transform: "scale(1.06)" },
          { opacity: 1, filter: "blur(0px)", transform: "scale(1)" },
        ],
        {
          duration: 1050,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        },
      );
    }

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const img = heroBgRef.current;
        if (!img) return;
        if (window.innerWidth >= 768) {
          const offset = Math.min(80, window.scrollY * 0.12);
          img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        } else {
          img.style.transform = "";
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <SeoHead
        title="Professional Carpet, Upholstery & Home Cleaning in Atlanta | Majestic"
        description="Six years of trusted professional cleaning in Greater Atlanta. Carpet, upholstery, house, deep, move-in/out, post-construction and commercial cleaning."
        path="/"
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: company.name,
            slogan: company.slogan,
            url: getCanonicalUrl("/"),
            image: getCanonicalUrl("/images/og-majestic.jpg"),
            logo: getCanonicalUrl("/images/majestic-logo.png"),
            email: company.contactEmail,
            telephone: company.smsNumber,
            priceRange: "$$",
            address: {
              "@type": "PostalAddress",
              addressLocality: company.city,
              addressRegion: company.region,
              addressCountry: "US",
            },
            areaServed: activeAreas().map((a) => `${a.name}, GA`),
            sameAs: [
              socialLinks.googleBusinessUrl,
              socialLinks.facebookUrl,
              socialLinks.instagramUrl,
            ].filter((url): url is string => Boolean(url)),
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: reviewSummary.averageRating,
              reviewCount: reviewSummary.totalCount,
              bestRating: 5,
              worstRating: 1,
            },
            makesOffer: services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.name },
            })),
          },
          { "@context": "https://schema.org", "@type": "WebSite", name: company.name },
        ]}
      />

      <section
        ref={heroSectionRef}
        id="hero-section"
        className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden bg-primary"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(216,191,143,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(27,45,79,0.9),transparent_60%)]"
          aria-hidden
        />
        <img
          ref={heroBgRef}
          src={hero}
          alt=""
          width={1600}
          height={1008}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 size-full object-cover object-center opacity-40 will-change-transform max-md:bottom-auto max-md:h-[66%] max-md:object-[62%_32%] max-md:opacity-95 max-md:[mask-image:linear-gradient(180deg,black_0%,black_38%,transparent_95%)] md:opacity-10"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,29,53,0.16)_0%,rgba(16,29,53,0.28)_26%,rgba(16,29,53,0.66)_48%,rgba(16,29,53,0.92)_68%,rgba(16,29,53,0.98)_100%)] md:hidden"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_40%_at_78%_14%,rgba(216,191,143,0.20),transparent_65%),radial-gradient(ellipse_80%_32%_at_50%_76%,rgba(216,191,143,0.09),transparent_70%)] md:hidden"
          aria-hidden
        />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-8 max-md:items-end max-md:pt-[clamp(2.25rem,9svh,7.5rem)] max-md:pb-2 sm:px-6 md:py-8 lg:py-10">
          <div className="grid w-full items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-12">
            <div className="max-md:min-w-0 md:col-span-7">
              <div
                data-hero-stagger
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/40 bg-navy-soft/80 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-xs max-md:border-gold/45 max-md:bg-primary/65 max-md:px-2.5 max-md:py-1 max-md:text-[0.6rem] max-md:tracking-[0.14em] max-md:backdrop-blur-md sm:text-xs"
              >
                <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                <span className="truncate">{company.slogan}</span>
              </div>

              <h1
                data-hero-stagger
                className="mt-5 font-serif text-[2.1rem] font-medium leading-[1.12] tracking-[-0.02em] text-primary-foreground max-md:mt-[clamp(0.45rem,1.5svh,1.25rem)] max-md:text-[clamp(1.55rem,4.3svh,2.2rem)] max-md:leading-[1.1] sm:text-5xl md:text-[clamp(2.2rem,4.6svh,3rem)] lg:text-[clamp(2.75rem,5.2svh,3.4rem)] xl:text-[3.7rem]"
              >
                Professional Carpet, Upholstery &amp; Home Cleaning in{" "}
                <span className="font-normal italic text-gold max-md:drop-shadow-[0_1px_12px_rgba(216,191,143,0.28)]">
                  Atlanta
                </span>
              </h1>

              <p
                data-hero-stagger
                className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/85 max-md:mt-[clamp(0.4rem,1.2svh,1rem)] max-md:text-[clamp(0.8125rem,2.1svh,0.95rem)] max-md:leading-[1.45] sm:mt-5 lg:text-[1.0625rem]"
              >
                Six years of trusted professional cleaning. Now offering even more. Experience
                reliable, detail-oriented cleaning for homes and businesses throughout Greater
                Atlanta.
              </p>

              <div
                data-hero-stagger
                className="mt-7 flex flex-col gap-3 max-md:mt-[clamp(0.65rem,2svh,1.5rem)] max-md:gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center"
              >
                <SmsButton
                  location="hero"
                  className="rounded-full px-7 py-3.5 text-sm shadow-soft transition-transform duration-200 hover:-translate-y-0.5 max-md:min-h-11 max-md:w-full max-md:py-2.5 max-md:text-[0.9rem] max-md:shadow-[0_10px_28px_-6px_rgba(216,191,143,0.45)] sm:text-base"
                />
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/35 bg-navy-soft/50 px-6 py-3.5 text-sm font-semibold text-primary-foreground backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-primary-foreground/10 max-md:min-h-10 max-md:w-full max-md:border-primary-foreground/20 max-md:bg-transparent max-md:py-2 max-md:font-medium max-md:text-primary-foreground/85 max-md:backdrop-blur-none sm:text-base"
                >
                  Explore Services <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>

              <div className="mt-4 flex max-w-full items-center justify-center rounded-full border border-gold/25 bg-navy-soft/55 px-3 py-1.5 text-center text-[0.6875rem] font-medium tracking-[0.01em] text-primary-foreground/90 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md max-md:mt-[clamp(0.5rem,1.5svh,1.25rem)] max-[390px]:px-2.5 max-[390px]:text-[0.625rem] md:hidden">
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

              <div
                data-hero-stagger
                className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-primary-foreground/75 md:flex lg:mt-7"
              >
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
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-gold" aria-hidden />
                  Same-Day Appointments Upon Request
                </span>
              </div>
            </div>

            <div className="hidden md:col-span-5 md:block" data-hero-stagger>
              <Link
                to="/services/carpet-cleaning"
                aria-label="Explore Carpet & Upholstery Cleaning"
                className="group relative block overflow-hidden rounded-2xl border border-gold/40 bg-navy-soft shadow-[0_24px_60px_-16px_rgba(0,0,0,0.5)]"
              >
                <div className="aspect-[4/5] max-h-[min(460px,56svh)] w-full overflow-hidden lg:aspect-[5/6]">
                  <img
                    data-hero-showcase-img
                    src={hero}
                    alt="Clean, bright modern Atlanta living room cared for by Majestic Cleaning Services"
                    width={1600}
                    height={1008}
                    fetchPriority="high"
                    className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/90 via-primary/20 to-transparent"
                  aria-hidden
                />

                {/* Frosted editorial trust badge */}
                <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary/65 px-3 py-1.5 text-xs font-medium text-primary-foreground backdrop-blur-md sm:left-4 sm:top-4">
                  <span className="flex size-4 items-center justify-center rounded-full bg-gold text-primary">
                    <CheckCircle2 className="size-2.5" aria-hidden />
                  </span>
                  <span>Trusted in Atlanta</span>
                </div>

                <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2.5 rounded-xl border border-primary-foreground/15 bg-primary/85 p-3 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold">
                        Now Offering · 2026
                      </p>
                      <p className="font-serif text-sm font-medium leading-snug text-primary-foreground sm:text-base">
                        Carpet &amp; Upholstery Cleaning
                      </p>
                    </div>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold text-primary transition-transform duration-300 group-hover:-rotate-45 group-hover:scale-105">
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </div>
                  <div className="h-0.5 w-full overflow-hidden rounded-full bg-primary-foreground/20">
                    <div className="h-full w-2/3 rounded-full bg-gold transition-all duration-500 group-hover:w-full" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center pb-2.5 pt-1 md:hidden">
          <a
            href="#now-offering"
            aria-label="Scroll to explore services"
            className="inline-flex min-h-9 flex-col items-center justify-center gap-0.5 px-3 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-primary-foreground/70 transition-colors hover:text-gold"
          >
            <span>Scroll to explore</span>
            <ChevronDown
              className="size-3.5 text-gold/80 animate-bounce motion-reduce:animate-none"
              aria-hidden
            />
          </a>
        </div>

        <div className="relative hidden border-t border-primary-foreground/12 bg-primary/90 md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground/75 sm:px-6">
            <span>Greater Atlanta, GA · Text-First Concierge</span>
            <a
              href="#now-offering"
              className="inline-flex items-center gap-2 text-primary-foreground/85 transition-colors hover:text-gold"
            >
              <span>Scroll down</span>
              <span
                aria-hidden
                className="flex size-5 items-center justify-center rounded-full bg-primary-foreground text-primary"
              >
                <ArrowDown className="size-3" />
              </span>
            </a>
            <Link
              to="/contact"
              className="font-semibold tracking-wider text-gold transition-colors hover:text-primary-foreground"
            >
              Request estimate →
            </Link>
          </div>
        </div>
      </section>

      <section
        id="now-offering"
        className="border-b border-border bg-secondary py-10 max-md:scroll-mt-18 max-md:py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal variant="fade-up">
            <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8 lg:gap-12">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                  New Services
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold sm:text-3xl">
                  {company.expansionTitle}
                </h2>
                <p className="mt-2.5 max-w-2xl text-ink">{company.expansionText}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch lg:flex-row lg:flex-nowrap">
                <Link
                  to="/services/carpet-cleaning"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft"
                >
                  Carpet Cleaning <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link
                  to="/services/upholstery-cleaning"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-background"
                >
                  Upholstery Cleaning <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Section>
        <Credibility />
      </Section>

      <Section tone="off">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="slide-left" className="min-w-0">
            <Heading
              eyebrow="What we do"
              title="Our Cleaning Services"
              intro={`${services.length} specialized services for homes and businesses across Atlanta — each delivered with the same care.`}
            />
          </Reveal>
          <Reveal variant="slide-right" className="shrink-0">
            <SmsButton location="services_section" variant="navy" />
          </Reveal>
        </div>
        <div className="mt-12">
          <ServiceCards />
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-8 sm:gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          <Reveal variant="slide-left" className="min-w-0 md:col-span-5">
            <Heading
              eyebrow="Before & After"
              eyebrowMotif="plain"
              title="See the Difference"
              intro="Drag the slider to compare real cleaning results from Majestic Cleaning Services in Greater Atlanta."
            />
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap md:flex-col lg:flex-row">
              <SmsButton location="before_after" className="w-full sm:w-auto md:w-full lg:w-auto" />
              <Link
                to="/our-work"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary sm:w-auto md:w-full lg:w-auto"
              >
                Explore Our Work <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
          <Reveal variant="slide-right" className="min-w-0 md:col-span-7">
            <HomeBeforeAfter />
          </Reveal>
        </div>
      </Section>

      <Section tone="navy">
        <ScrollManifesto />
        <div
          id="why-choose-majestic"
          className="grid scroll-mt-24 items-start gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <Reveal variant="fade-up" className="min-w-0 md:max-w-2xl lg:col-span-5 lg:max-w-none">
            <Heading
              light
              eyebrow="Our standard"
              eyebrowMotif="crown"
              title="Why Choose Majestic?"
              intro="Thoughtful, dependable cleaning standards shaped around your home or workplace."
            />
            <div className="mt-7">
              <SmsButton location="why_choose" />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-primary-foreground/15 pt-6 sm:gap-6">
              <div>
                <p className="font-serif text-lg font-medium text-gold">Text-First</p>
                <p className="mt-1 text-xs leading-relaxed text-primary-foreground/75">
                  Send details or photos by SMS for a fast estimate.
                </p>
              </div>
              <div>
                <p className="font-serif text-lg font-medium text-gold">Atlanta Local</p>
                <p className="mt-1 text-xs leading-relaxed text-primary-foreground/75">
                  Homes, carpets, upholstery, and commercial spaces.
                </p>
              </div>
            </div>
          </Reveal>

          <ul className="grid min-w-0 gap-5 sm:grid-cols-2 lg:col-span-7">
            {why.map((w, idx) => {
              const Icon = w.icon;
              const tapped = isTapped(idx);
              return (
                <li key={w.t}>
                  <div
                    onClick={() => triggerTap(idx)}
                    className={cn(
                      "group flex h-full w-full touch-manipulation flex-col justify-between rounded-xl border p-6 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-gold/60 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:p-7",
                      tapped
                        ? "-translate-y-1 border-gold bg-navy-soft/90 shadow-[0_14px_34px_-16px_rgba(216,191,143,0.34)]"
                        : "border-primary-foreground/12 bg-navy-soft/55",
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={cn(
                            "flex size-10 items-center justify-center rounded-lg border transition-all duration-300",
                            tapped
                              ? "scale-110 -rotate-6 border-gold bg-gold text-primary"
                              : "border-gold/30 bg-primary/60 text-gold group-hover:scale-105 group-hover:border-gold/60 group-hover:bg-gold group-hover:text-primary",
                          )}
                        >
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <span
                          aria-hidden
                          className={cn(
                            "text-[0.68rem] font-semibold tabular-nums tracking-widest transition-colors",
                            tapped
                              ? "text-gold"
                              : "text-primary-foreground/35 group-hover:text-gold",
                          )}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-primary-foreground sm:text-xl">
                        {w.t}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
                        {w.d}
                      </p>
                    </div>
                    <div
                      aria-hidden
                      className="mt-5 h-0.5 w-full overflow-hidden rounded-full bg-primary-foreground/12"
                    >
                      <div
                        className={cn(
                          "h-full rounded-full bg-gold transition-all duration-500 ease-out",
                          tapped ? "w-full" : "w-0 group-hover:w-1/2",
                        )}
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="slide-left" className="min-w-0">
            <Heading
              eyebrow="Our work"
              eyebrowMotif="plain"
              title="A Gallery of Real Results"
              intro="Real completed carpet, residential, deep, and move-out cleaning results across Greater Atlanta."
            />
          </Reveal>
          <Reveal variant="slide-right" className="shrink-0">
            <Link
              to="/our-work"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-soft"
            >
              Visit Our Work <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <Reveal variant="fade-up" className="mt-6">
          <div className="grid max-w-[320px] grid-cols-2 gap-2.5 sm:max-w-xl sm:grid-cols-4 sm:gap-3 lg:max-w-2xl">
            {HOME_GALLERY.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="group relative aspect-square touch-manipulation overflow-hidden rounded-lg border border-border/70 bg-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-soft active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
              >
                <ResponsiveImage
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={900}
                  className="size-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 group-active:scale-105 motion-reduce:group-hover:scale-100"
                />
                <span
                  aria-hidden
                  className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full border border-primary-foreground/25 bg-primary/65 text-gold backdrop-blur-xs transition-all duration-300 group-hover:-rotate-45 group-hover:bg-gold group-hover:text-primary group-active:-rotate-45 group-active:bg-gold group-active:text-primary"
                >
                  <ArrowRight className="size-3" />
                </span>
                <span className="absolute inset-x-0 bottom-0 truncate bg-linear-to-t from-primary/90 via-primary/55 to-transparent px-2.5 pb-2 pt-6 text-xs font-medium text-primary-foreground">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section tone="off">
        <Reveal variant="fade-up">
          <Heading
            eyebrow="Reviews"
            eyebrowMotif="plain"
            title="What Our Customers Say"
            intro="Verified 5-star feedback from Atlanta homeowners and businesses."
          />
        </Reveal>
        <Reveal variant="fade-up" delay={60} className="mt-8">
          <ReviewsList showSmsCta={false} />
        </Reveal>
      </Section>

      <Section>
        <div className="grid items-start gap-10 md:grid-cols-12 md:gap-8 lg:gap-14">
          <Reveal variant="fade-up" className="min-w-0 md:col-span-5">
            <div className="majestic-animated-gradient rounded-2xl border border-gold/25 p-5 text-primary-foreground shadow-soft sm:p-8">
              <Heading
                light
                eyebrow="Areas we serve"
                eyebrowMotif="plain"
                title="Proudly Serving Atlanta"
                intro="Serving Atlanta and 30+ surrounding communities across North, Northwest, Northeast, Central & South Atlanta."
              />
              <ul className="mt-6 flex flex-wrap gap-2">
                {featuredAreas().map((a) => (
                  <li
                    key={a.slug}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-navy-soft/80 px-3.5 py-1.5 text-sm font-semibold text-primary-foreground"
                  >
                    <MapPin className="size-3.5 shrink-0 text-gold" aria-hidden />
                    {a.name}
                  </li>
                ))}
                <li className="inline-flex items-center rounded-full border border-primary-foreground/20 bg-primary/40 px-3.5 py-1.5 text-xs font-medium text-gold">
                  +{Math.max(0, activeAreas().length - featuredAreas().length)} surrounding cities
                </li>
              </ul>
              <div className="mt-8">
                <Link
                  to="/areas-we-serve"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-gold/90"
                >
                  All {activeAreas().length} service areas{" "}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal variant="fade-up" className="min-w-0 md:col-span-7">
            <Heading eyebrow="FAQ" eyebrowMotif="plain" title="Common Questions" />
            <div className="mt-6">
              <FaqAccordion items={faqs.slice(0, 4)} />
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
