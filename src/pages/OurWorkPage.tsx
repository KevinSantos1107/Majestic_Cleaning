import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getService, SERVICE_SHORT_LABELS, services, type Service } from "@/data/services";
import { SeoHead } from "@/lib/seo";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { breadcrumbNode, imageObjectNode, schemaGraph, webPageNode } from "@/lib/structured-data";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { ResponsiveImage } from "@/components/site/ResponsiveImage";
import { Reveal } from "@/components/site/Reveal";
import { Heading, Section } from "@/components/site/Section";
import { ServicePillBar } from "@/components/site/ServicePillBar";
import { SocialLinksRow } from "@/components/site/SocialLinks";

const FILTER_ITEMS = [
  { id: "all", label: "All Services" },
  ...services.map((s) => ({
    id: s.slug,
    label: SERVICE_SHORT_LABELS[s.slug] ?? s.name,
  })),
];

function getServicePreviewSrc(s: Service): string {
  return s.gallery?.[0]?.src ?? s.afterImage ?? s.image;
}

function getServicePhotoSummary(s: Service): string {
  const galleryCount = s.gallery?.length ?? 0;
  const hasComparison = Boolean(s.beforeImage && s.afterImage);
  if (hasComparison && galleryCount > 0) {
    return `Before & After · ${galleryCount} ${galleryCount === 1 ? "photo" : "photos"}`;
  }
  if (hasComparison) return "Before & After comparison";
  if (galleryCount > 0) {
    return `${galleryCount} project ${galleryCount === 1 ? "photo" : "photos"}`;
  }
  return "Explore service details";
}

export function OurWorkPage() {
  const [filter, setFilter] = useState<string>("all");
  const crumbs = [{ label: "Our Work" }];
  const visibleServices = filter === "all" ? services : services.filter((s) => s.slug === filter);
  const featured = getService("post-construction-cleaning") ?? services[0];
  const ourWorkImages = (() => {
    const seen = new Set<string>();
    const items: { path: string; caption: string }[] = [];
    const push = (imgPath: string | undefined, caption: string) => {
      if (!imgPath || seen.has(imgPath)) return;
      seen.add(imgPath);
      items.push({ path: imgPath, caption });
    };
    if (featured) {
      push(featured.beforeImage, featured.beforeAlt ?? `${featured.name} before cleaning`);
      push(featured.afterImage, featured.afterAlt ?? `${featured.name} after cleaning`);
    }
    for (const s of services) {
      push(getServicePreviewSrc(s), s.gallery?.[0]?.alt ?? s.name);
    }
    return items.map((img) => imageObjectNode(img));
  })();

  return (
    <>
      <SeoHead
        title="Our Work | Majestic Cleaning Services Atlanta"
        description="Before and after results from Majestic Cleaning Services in Atlanta, GA, organized by service."
        path="/our-work"
        schemas={[
          schemaGraph(
            webPageNode({
              type: "CollectionPage",
              path: "/our-work",
              name: "Our Work | Majestic Cleaning Services Atlanta",
              description:
                "Before and after results from Majestic Cleaning Services in Atlanta, GA, organized by service.",
            }),
            ...ourWorkImages,
            breadcrumbNode(crumbs, "/our-work"),
          ),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Gallery"
        title="Our Work"
        intro="Real cleaning results from our projects across Greater Atlanta, organized by service."
      />
      <Section>
        {featured && (
          <div className="grid items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-12">
            <Reveal variant="slide-left" className="min-w-0 md:col-span-5">
              <Heading
                eyebrow="Featured Transformation"
                eyebrowMotif="plain"
                title="Before & After"
                intro={
                  featured.beforeAfterIntro ??
                  "Drag the slider or use the keyboard arrow keys to compare."
                }
              />
            </Reveal>
            <Reveal variant="slide-right" className="min-w-0 md:col-span-7">
              <BeforeAfter
                label={featured.name}
                beforeSrc={featured.beforeImage}
                afterSrc={featured.afterImage}
                beforeAlt={featured.beforeAlt}
                afterAlt={featured.afterAlt}
              />
            </Reveal>
          </div>
        )}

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

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {visibleServices.map((s, idx) => (
              <li key={s.slug}>
                <Reveal
                  variant={idx % 3 === 0 ? "slide-left" : idx % 3 === 1 ? "fade-up" : "slide-right"}
                  delay={(idx % 3) * 60}
                >
                  <Link
                    to={`/services/${s.slug}`}
                    className="group relative flex aspect-[4/5] touch-manipulation flex-col justify-end overflow-hidden rounded-xl border border-border bg-primary transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-soft active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
                  >
                    <ResponsiveImage
                      src={getServicePreviewSrc(s)}
                      alt={s.gallery?.[0]?.alt ?? s.name}
                      loading="lazy"
                      decoding="async"
                      width={900}
                      height={1200}
                      className="absolute inset-0 size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:group-hover:scale-100"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-linear-to-t from-primary via-primary/45 to-transparent transition-opacity duration-300 group-hover:from-primary/95"
                    />
                    <span
                      aria-hidden
                      className="absolute right-2.5 top-2.5 flex size-7 items-center justify-center rounded-full border border-primary-foreground/25 bg-primary/65 text-gold backdrop-blur-md transition-all duration-300 group-hover:-rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-primary sm:right-3 sm:top-3 sm:size-8"
                    >
                      <ArrowRight className="size-3.5" />
                    </span>
                    <div className="relative p-3.5 sm:p-4">
                      <h3 className="text-sm font-semibold leading-snug text-primary-foreground sm:text-base">
                        {s.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-medium text-gold sm:text-xs">
                        {getServicePhotoSummary(s)}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal variant="fade-up" className="mt-10">
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-secondary/50 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
                  Follow Our Work
                </p>
                <p className="mt-1 text-sm text-ink">
                  See more recent before-and-after transformations and updates on our social pages.
                </p>
              </div>
              <SocialLinksRow variant="light" showLabels includeGoogle={false} />
            </div>
          </Reveal>
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
