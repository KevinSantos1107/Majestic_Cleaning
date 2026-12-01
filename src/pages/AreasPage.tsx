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
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeAreas().map((a, idx) => (
            <li key={a.slug}>
              <Reveal variant={idx % 2 === 0 ? "slide-left" : "slide-right"}>
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-6 shadow-xs">
                  <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-gold-deep">
                    <MapPin className="size-5" aria-hidden />
                  </span>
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
