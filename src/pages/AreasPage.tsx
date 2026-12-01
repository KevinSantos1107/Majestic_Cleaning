import { MapPin } from "lucide-react";
import { activeAreas } from "@/data/service-areas";
import { SeoHead } from "@/lib/seo";
import { breadcrumbLd } from "@/components/site/Breadcrumbs";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { PendingNote, Section } from "@/components/site/Section";
import { SmsButton } from "@/components/site/SmsButton";

export function AreasPage() {
  const crumbs = [{ label: "Areas We Serve" }];
  const areas = activeAreas();
  return (
    <>
      <SeoHead
        title="Areas We Serve | Majestic Cleaning Services Atlanta"
        description="Majestic Cleaning Services is based in Atlanta, GA. See the areas we serve for residential and commercial cleaning."
        path="/areas-we-serve"
        schemas={[breadcrumbLd(crumbs, "/areas-we-serve")]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Local service"
        title="Areas We Serve"
        intro="Based in Atlanta, Georgia. Not sure if we cover your neighborhood? Text us your ZIP code."
      >
        <SmsButton location="areas_hero" />
      </PageHero>
      <Section>
        <ul
          className={
            areas.length === 1 ? "grid max-w-md gap-4" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {areas.map((a, idx) => (
            <li key={a.slug}>
              <Reveal variant={idx % 2 === 0 ? "slide-left" : "slide-right"}>
                <div className="flex touch-manipulation items-center gap-3.5 rounded-r-lg border-l-2 border-gold bg-secondary/60 px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100">
                  <MapPin className="size-5 shrink-0 text-gold-deep" aria-hidden />
                  <span className="font-serif text-xl font-semibold text-primary">{a.name}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal variant="fade-up" className="mt-8">
          <PendingNote>
            Additional Greater Atlanta metro cities will be published here once confirmed by
            Majestic Cleaning Services.
          </PendingNote>
        </Reveal>
      </Section>
      <CtaBanner />
    </>
  );
}
