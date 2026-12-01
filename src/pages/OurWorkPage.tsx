import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "@/data/services";
import { SeoHead } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { breadcrumbLd } from "@/components/site/Breadcrumbs";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Heading, PendingNote, Section } from "@/components/site/Section";

export function OurWorkPage() {
  const [filter, setFilter] = useState<string>("all");
  const crumbs = [{ label: "Our Work" }];
  const visibleServices = filter === "all" ? services : services.filter((s) => s.slug === filter);

  return (
    <>
      <SeoHead
        title="Our Work | Majestic Cleaning Services Atlanta"
        description="Before and after results from Majestic Cleaning Services in Atlanta, GA, organized by service."
        path="/our-work"
        schemas={[breadcrumbLd(crumbs, "/our-work")]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Gallery"
        title="Our Work"
        intro="Before and after results from our cleaning jobs, organized by service."
      />
      <Section>
        <PendingNote>
          Our gallery of real job photos is currently being curated with Majestic Cleaning Services.
          The interactive slider below uses illustrative sample images only — never represented as
          completed company work.
        </PendingNote>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal variant="slide-left" className="lg:col-span-5">
            <Heading
              eyebrow="Example Slider"
              eyebrowMotif="plain"
              title="Before & After"
              intro="Drag the slider, tap the preset buttons, or use the keyboard arrow keys to compare."
            />
          </Reveal>
          <Reveal variant="slide-right" className="lg:col-span-7">
            <BeforeAfter />
          </Reveal>
        </div>

        <div className="mt-16 border-t border-border pt-12">
          <Reveal variant="fade-up">
            <h2 className="text-2xl font-semibold sm:text-3xl">Browse by Service Category</h2>
            <div
              className="mt-5 flex flex-wrap gap-2.5"
              role="tablist"
              aria-label="Filter gallery by service"
            >
              <button
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                onClick={() => setFilter("all")}
                className={cn(
                  "min-h-11 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
                  filter === "all"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-ink hover:border-gold",
                )}
              >
                All Services
              </button>
              {services.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  role="tab"
                  aria-selected={filter === s.slug}
                  onClick={() => setFilter(s.slug)}
                  className={cn(
                    "min-h-11 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
                    filter === s.slug
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-ink hover:border-gold",
                  )}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </Reveal>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((s, idx) => (
              <li key={s.slug}>
                <Reveal
                  variant={idx % 3 === 0 ? "slide-left" : idx % 3 === 1 ? "fade-up" : "slide-right"}
                  delay={(idx % 3) * 70}
                >
                  <Link
                    to={`/services/${s.slug}`}
                    className="group flex aspect-[4/3] touch-manipulation flex-col items-center justify-center rounded-xl border border-dashed border-border bg-secondary p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-card hover:shadow-xs active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                  >
                    <ImageIcon
                      className="size-8 text-gold-deep transition-transform duration-300 group-hover:scale-110 group-active:scale-110"
                      aria-hidden
                    />
                    <h3 className="mt-3 text-lg font-semibold text-primary">{s.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Real client before &amp; after photos coming soon
                    </p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
