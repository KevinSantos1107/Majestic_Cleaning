import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICE_SHORT_LABELS, services } from "@/data/services";
import { SeoHead } from "@/lib/seo";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { breadcrumbLd } from "@/lib/structured-data";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Heading, PendingNote, Section } from "@/components/site/Section";
import { ServicePillBar } from "@/components/site/ServicePillBar";

const FILTER_ITEMS = [
  { id: "all", label: "All Services" },
  ...services.map((s) => ({
    id: s.slug,
    label: SERVICE_SHORT_LABELS[s.slug] ?? s.name,
  })),
];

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

        <div className="mt-10 grid items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-12">
          <Reveal variant="slide-left" className="min-w-0 md:col-span-5">
            <Heading
              eyebrow="Example Slider"
              eyebrowMotif="plain"
              title="Before & After"
              intro="Drag the slider or use the keyboard arrow keys to compare."
            />
          </Reveal>
          <Reveal variant="slide-right" className="min-w-0 md:col-span-7">
            <BeforeAfter />
          </Reveal>
        </div>

        <div className="mt-16 border-t border-border pt-12">
          <Reveal variant="fade-up" className="min-w-0">
            <h2 className="text-2xl font-semibold sm:text-3xl">Browse by Service Category</h2>
            <ServicePillBar
              items={FILTER_ITEMS}
              activeId={filter}
              onSelect={setFilter}
              ariaLabel="Filter gallery by service"
              className="mt-5 max-w-full lg:w-fit"
            />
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
