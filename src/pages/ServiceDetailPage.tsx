import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useParams } from "react-router-dom";
import { Check, ChevronLeft, ChevronRight, Expand, Sparkles, X } from "lucide-react";
import { company } from "@/data/company";
import { getService, services } from "@/data/services";
import { SeoHead } from "@/lib/seo";
import {
  breadcrumbNode,
  faqNode,
  schemaGraph,
  serviceImageNodes,
  serviceNode,
} from "@/lib/structured-data";
import { useTactileTap } from "@/lib/use-tactile-tap";
import { cn } from "@/lib/utils";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { CtaBanner } from "@/components/site/CtaBanner";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { PageHero } from "@/components/site/PageHero";
import { ResponsiveImage } from "@/components/site/ResponsiveImage";
import { Reveal } from "@/components/site/Reveal";
import { Heading, PendingNote, Section } from "@/components/site/Section";
import { ServiceCards } from "@/components/site/ServiceCards";
import { SmsButton } from "@/components/site/SmsButton";
import { NotFoundPage } from "./NotFoundPage";

function getGalleryGridClass(count: number): string {
  if (count <= 2) return "mt-6 grid max-w-xl grid-cols-2 gap-2.5 sm:gap-3";
  if (count === 3) return "mt-6 grid max-w-3xl grid-cols-3 gap-2 sm:gap-3 md:grid-cols-3";
  if (count === 4) return "mt-6 grid max-w-4xl grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3";
  return "mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-5 lg:grid-cols-6";
}

export function ServiceDetailPage() {
  const { slug = "" } = useParams();
  const s = getService(slug);
  const { triggerTap, isTapped } = useTactileTap();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const gallery = s?.gallery ?? [];
  const galleryCount = gallery.length;

  useEffect(() => {
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    if (lightboxIdx === null || galleryCount === 0) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowRight") setLightboxIdx((prev) => ((prev ?? 0) + 1) % galleryCount);
      else if (e.key === "ArrowLeft")
        setLightboxIdx((prev) => ((prev ?? 0) - 1 + galleryCount) % galleryCount);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.overscrollBehavior = prevBodyOverscroll;
    };
  }, [lightboxIdx, galleryCount]);

  if (!s) return <NotFoundPage />;

  const path = `/services/${s.slug}`;
  const crumbs = [{ label: "Services", to: "/services" }, { label: s.name }];
  const related = services.filter((x) => s.related.includes(x.slug));
  const hasGallery = galleryCount > 0;
  const hasBeforeAfter = Boolean(s.beforeImage && s.afterImage);
  const galleryAspectClass = s.galleryAspect === "4/3" ? "aspect-[4/3]" : "aspect-[3/4]";
  const galleryGridClass = getGalleryGridClass(galleryCount);
  const activePhoto = lightboxIdx !== null ? gallery[lightboxIdx] : undefined;

  return (
    <>
      <SeoHead
        title={s.metaTitle}
        description={s.metaDescription}
        path={path}
        schemas={[
          schemaGraph(
            serviceNode(s, path),
            ...(s.faqs.some((f) => !f.pending) ? [faqNode(s.faqs)] : []),
            ...serviceImageNodes(s),
            breadcrumbNode(crumbs, path),
          ),
        ]}
      />

      <PageHero
        crumbs={crumbs}
        eyebrow="Our services"
        title={s.h1}
        intro={s.intro}
        bgImage={s.image}
      >
        <SmsButton
          location={`service_${s.slug}`}
          className="rounded-full px-6 py-3 shadow-soft max-md:min-h-12 max-md:w-full"
        />
        <Link
          to={`/contact?service=${encodeURIComponent(s.slug)}`}
          className="inline-flex items-center justify-center rounded-full border border-primary-foreground/35 bg-transparent px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:border-gold/60 hover:bg-primary-foreground/10 max-md:min-h-11 max-md:w-full max-md:border-primary-foreground/25 max-md:font-medium max-md:text-primary-foreground/90"
        >
          Request a Free Estimate
        </Link>
      </PageHero>

      {s.highlights && s.highlights.length > 0 && (
        <div className="border-b border-border bg-secondary/70">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-4 sm:px-6">
            {s.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary sm:text-sm"
              >
                <span className="size-1.5 rounded-full bg-gold-deep" aria-hidden />
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {s.provisional && (
        /* CLIENTE: confirmar descrição oficial do serviço e mudar provisional para false em src/data/services.ts */
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
          <PendingNote>alterar com informações do cliente</PendingNote>
        </div>
      )}

      {s.isNew && (
        <Section className="pb-0 sm:pb-0">
          <Reveal variant="scale-in">
            <div className="relative overflow-hidden rounded-2xl border border-gold/60 bg-secondary p-5 sm:p-8">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-gold" aria-hidden />
              <div className="pl-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
                  <Sparkles className="size-3.5" aria-hidden />
                  Service Expansion
                </span>
                <h2 className="mt-2 text-2xl font-semibold">{company.expansionTitle}</h2>
                <p className="mt-2 text-ink">{company.expansionText}</p>
              </div>
            </div>
          </Reveal>
        </Section>
      )}

      <Section>
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-8 lg:gap-14">
          <Reveal variant="slide-left" className="min-w-0">
            <div
              onClick={() => triggerTap("included")}
              className={cn(
                "h-full touch-manipulation rounded-2xl border bg-card p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-soft active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8",
                isTapped("included")
                  ? "-translate-y-0.5 border-gold shadow-soft"
                  : "border-border shadow-xs",
              )}
            >
              <Heading eyebrow="What's included" title={`Your ${s.name} visit`} />
              <ul className="mt-7 space-y-4">
                {s.included.map((i) => (
                  <li key={i} className="flex gap-3 text-ink">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-gold-deep">
                      <Check className="size-3.5" aria-hidden />
                    </span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              {s.idealFor && (
                <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-ink">
                  <strong className="font-semibold text-primary">Ideal for:</strong> {s.idealFor}
                </p>
              )}
            </div>
          </Reveal>

          <Reveal variant="slide-right" className="min-w-0">
            <div className="border-l-2 border-gold pl-4 sm:pl-7">
              <Heading eyebrow="Benefits" eyebrowMotif="plain" title="Why it's worth it" />
              <ul className="mt-7 divide-y divide-border border-y border-border">
                {s.benefits.map((b, idx) => {
                  const tapped = isTapped(`benefit-${idx}`);
                  return (
                    <li
                      key={b}
                      onClick={() => triggerTap(`benefit-${idx}`)}
                      className={cn(
                        "flex touch-manipulation items-baseline gap-4 rounded-r-lg px-2 py-4 transition-all duration-300 hover:bg-secondary/60 active:scale-[0.99] motion-reduce:transition-none sm:py-5",
                        tapped && "translate-x-1 bg-secondary/70",
                      )}
                    >
                      <span className="font-serif text-lg italic text-gold-deep">0{idx + 1}</span>
                      <span className="font-serif text-lg font-medium text-primary sm:text-xl">
                        {b}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {hasBeforeAfter && (
        <Section tone="off">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
            <Reveal variant="slide-left" className="min-w-0 md:col-span-5">
              <Heading
                eyebrow="Before & After"
                eyebrowMotif="plain"
                title="Results you can see"
                intro={
                  s.beforeAfterIntro ??
                  "Real before and after results from Majestic Cleaning Services."
                }
              />
              <SmsButton
                location={`service_${s.slug}_before_after`}
                className="mt-8"
                variant="navy"
              />
            </Reveal>
            <Reveal variant="slide-right" className="min-w-0 md:col-span-7">
              <BeforeAfter
                label={s.name}
                beforeSrc={s.beforeImage}
                afterSrc={s.afterImage}
                beforeAlt={s.beforeAlt}
                afterAlt={s.afterAlt}
              />
            </Reveal>
          </div>
        </Section>
      )}

      {hasGallery && (
        <Section tone={hasBeforeAfter ? "white" : "off"}>
          <Reveal variant="fade-up">
            <Heading
              eyebrow="Gallery"
              eyebrowMotif="plain"
              title={`${s.name} Photo Gallery`}
              intro={
                s.galleryIntro ??
                "Tap any photo to enlarge. Real project photos from Majestic Cleaning Services in Greater Atlanta."
              }
            />
          </Reveal>
          <div className={galleryGridClass}>
            {gallery.map((photo, idx) => (
              <Reveal
                key={photo.src}
                variant={idx % 3 === 0 ? "slide-left" : idx % 3 === 1 ? "scale-in" : "slide-right"}
                delay={(idx % 4) * 50}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`View photo ${idx + 1} of ${galleryCount}: ${photo.alt}`}
                  className={cn(
                    "group relative block w-full touch-manipulation overflow-hidden rounded-lg border border-border bg-secondary text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-[0.98]",
                    galleryAspectClass,
                  )}
                >
                  <ResponsiveImage
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    width={s.galleryAspect === "4/3" ? 1200 : 900}
                    height={s.galleryAspect === "4/3" ? 900 : 1200}
                    className={cn(
                      "size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100",
                      photo.objectPosition ?? "object-center",
                    )}
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-1.5 right-1.5 flex size-6 items-center justify-center rounded-full border border-primary-foreground/20 bg-primary/65 text-gold opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:bottom-2 sm:right-2 sm:size-7"
                  >
                    <Expand className="size-3" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {activePhoto &&
        lightboxIdx !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${s.name} photo ${lightboxIdx + 1} of ${galleryCount}`}
            onClick={() => setLightboxIdx(null)}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null || galleryCount <= 1) return;
              const endX = e.changedTouches[0]?.clientX;
              if (typeof endX !== "number") return;
              const delta = endX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (Math.abs(delta) > 45) {
                setLightboxIdx((prev) =>
                  delta < 0
                    ? ((prev ?? 0) + 1) % galleryCount
                    : ((prev ?? 0) - 1 + galleryCount) % galleryCount,
                );
              }
            }}
            className="fixed inset-0 z-[100] flex h-dvh w-screen touch-none items-center justify-center overflow-hidden overscroll-none bg-primary/92 p-3 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-full w-full max-w-4xl flex-col items-center justify-center gap-2.5 sm:gap-3"
            >
              <div className="flex w-full items-center justify-between gap-3 px-1">
                <span className="rounded-full border border-primary-foreground/15 bg-primary/70 px-3 py-1 text-xs font-semibold tabular-nums text-gold">
                  {lightboxIdx + 1} / {galleryCount}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close photo preview"
                  className="flex size-10 items-center justify-center rounded-full border border-primary-foreground/25 bg-primary/80 text-primary-foreground transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>

              <div className="relative flex w-full items-center justify-center">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[calc(100dvh-9.5rem)] w-auto max-w-full select-none rounded-xl border border-gold/30 object-contain shadow-2xl"
                />

                {galleryCount > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx - 1 + galleryCount) % galleryCount)
                      }
                      aria-label="Previous photo"
                      className="absolute left-1.5 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/25 bg-primary/80 text-primary-foreground backdrop-blur-xs transition-colors hover:border-gold hover:text-gold sm:left-3 sm:size-11"
                    >
                      <ChevronLeft className="size-5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % galleryCount)}
                      aria-label="Next photo"
                      className="absolute right-1.5 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/25 bg-primary/80 text-primary-foreground backdrop-blur-xs transition-colors hover:border-gold hover:text-gold sm:right-3 sm:size-11"
                    >
                      <ChevronRight className="size-5" aria-hidden />
                    </button>
                  </>
                )}
              </div>

              <p className="max-w-2xl px-2 text-center text-xs leading-snug text-primary-foreground/90 sm:text-sm">
                {activePhoto.alt}
              </p>
            </div>
          </div>,
          document.body,
        )}

      <Section tone={hasBeforeAfter === hasGallery ? "off" : "white"}>
        <Reveal variant="fade-up" className="mx-auto max-w-3xl">
          <Heading eyebrow="FAQ" eyebrowMotif="plain" title={`${s.name} questions`} />
          <div className="mt-8">
            <FaqAccordion items={s.faqs} />
          </div>
        </Reveal>
      </Section>

      <Section tone={hasBeforeAfter === hasGallery ? "white" : "off"}>
        <Reveal variant="fade-up">
          <Heading eyebrow="Related services" eyebrowMotif="plain" title="You might also need" />
        </Reveal>
        <div className="mt-10">
          <ServiceCards items={related} />
        </div>
      </Section>

      <CtaBanner
        title={s.ctaTitle ?? `Get a free ${s.name.toLowerCase()} estimate`}
        {...(s.ctaText ? { text: s.ctaText } : {})}
        ctaTo={`/contact?service=${encodeURIComponent(s.slug)}`}
      />
    </>
  );
}
