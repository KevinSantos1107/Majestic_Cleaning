import { Link, useParams } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import { company } from "@/data/company";
import { getService, services } from "@/data/services";
import { SeoHead } from "@/lib/seo";
import { breadcrumbLd, faqLd } from "@/lib/structured-data";
import { useTactileTap } from "@/lib/use-tactile-tap";
import { cn } from "@/lib/utils";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { CtaBanner } from "@/components/site/CtaBanner";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Heading, PendingNote, Section } from "@/components/site/Section";
import { ServiceCards } from "@/components/site/ServiceCards";
import { SmsButton } from "@/components/site/SmsButton";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceDetailPage() {
  const { slug = "" } = useParams();
  const s = getService(slug);
  const { triggerTap, isTapped } = useTactileTap();
  if (!s) return <NotFoundPage />;

  const path = `/services/${s.slug}`;
  const crumbs = [{ label: "Services", to: "/services" }, { label: s.name }];
  const related = services.filter((x) => s.related.includes(x.slug));
  const gallery = s.gallery ?? [];
  const hasGallery = gallery.length > 0;

  return (
    <>
      <SeoHead
        title={s.metaTitle}
        description={s.metaDescription}
        path={path}
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            serviceType: s.name,
            areaServed: "Atlanta, GA",
            provider: { "@type": "LocalBusiness", name: company.name },
          },
          ...(s.faqs.some((f) => !f.pending) ? [faqLd(s.faqs)] : []),
          breadcrumbLd(crumbs, path),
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

      <Section tone="off">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          <Reveal variant="slide-left" className="min-w-0 md:col-span-5">
            {/* CLIENTE: adicionar beforeImage, afterImage e beforeAfterIntro reais em src/data/services.ts */}
            <Heading
              eyebrow="Before & After"
              eyebrowMotif="plain"
              title="Results you can see"
              intro={s.beforeAfterIntro ?? "alterar com informações do cliente"}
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
              sample={!s.beforeImage || !s.afterImage}
            />
          </Reveal>
        </div>
      </Section>

      {hasGallery && (
        <Section>
          <Reveal variant="fade-up">
            <Heading
              eyebrow="Gallery"
              eyebrowMotif="plain"
              title={`${s.name} Photo Gallery`}
              intro="Real before and after photos from completed Majestic projects."
            />
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {gallery.map((photo, idx) => (
              <Reveal
                key={photo.src}
                variant={idx === 0 ? "slide-left" : idx === 1 ? "scale-in" : "slide-right"}
                delay={idx * 80}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-border bg-secondary">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section tone={hasGallery ? "off" : "white"}>
        <Reveal variant="fade-up" className="mx-auto max-w-3xl">
          <Heading eyebrow="FAQ" eyebrowMotif="plain" title={`${s.name} questions`} />
          <div className="mt-8">
            <FaqAccordion items={s.faqs} />
          </div>
        </Reveal>
      </Section>

      <Section tone={hasGallery ? "white" : "off"}>
        <Reveal variant="fade-up">
          <Heading eyebrow="Related services" eyebrowMotif="plain" title="You might also need" />
        </Reveal>
        <div className="mt-10">
          <ServiceCards items={related} />
        </div>
      </Section>

      <CtaBanner
        title={s.ctaTitle ?? `Get a free ${s.name.toLowerCase()} estimate`}
        ctaTo={`/contact?service=${encodeURIComponent(s.slug)}`}
      />
    </>
  );
}
