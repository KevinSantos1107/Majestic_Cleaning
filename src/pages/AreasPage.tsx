import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { activeAreas } from "@/data/service-areas";
import { SeoHead } from "@/lib/seo";
import { breadcrumbLd } from "@/lib/structured-data";
import { useTactileTap } from "@/lib/use-tactile-tap";
import { cn } from "@/lib/utils";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SmsButton } from "@/components/site/SmsButton";

const TRAVEL_FEES = [
  { distance: "Up to 30 miles", fee: "No additional fee" },
  { distance: "Over 30 to 40 miles", fee: "$25" },
  { distance: "Over 40 to 50 miles", fee: "$40" },
  { distance: "Over 50 miles", fee: "Custom estimate; subject to availability" },
] as const;

export function AreasPage() {
  const crumbs = [{ label: "Areas We Serve" }];
  const areas = activeAreas();
  const { triggerTap, isTapped } = useTactileTap();
  return (
    <>
      <SeoHead
        title="Areas We Serve | Majestic Cleaning Services Atlanta"
        description="Majestic Cleaning Services proudly serves Atlanta, GA and surrounding communities. View our standard service area and extended service area travel fee policy."
        path="/areas-we-serve"
        schemas={[breadcrumbLd(crumbs, "/areas-we-serve")]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Local service"
        title="Areas We Serve"
        intro="Proudly serving Atlanta and surrounding communities. Extended service areas are available upon request. Contact us to confirm service availability and travel fees for your ZIP code."
      >
        <SmsButton location="areas_hero" />
      </PageHero>
      <Section>
        <ul
          className={
            areas.length === 1 ? "grid max-w-md gap-4" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {areas.map((a, idx) => {
            const tapped = isTapped(`area-${a.slug}`);
            return (
              <li key={a.slug}>
                <Reveal variant={idx % 2 === 0 ? "slide-left" : "slide-right"}>
                  <div
                    onClick={() => triggerTap(`area-${a.slug}`)}
                    className={cn(
                      "flex touch-manipulation items-center gap-3.5 rounded-r-lg border-l-2 border-gold px-5 py-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-secondary active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
                      tapped ? "-translate-y-0.5 bg-secondary shadow-xs" : "bg-secondary/60",
                    )}
                  >
                    <MapPin className="size-5 shrink-0 text-gold-deep" aria-hidden />
                    <span className="font-serif text-xl font-semibold text-primary">{a.name}</span>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal variant="fade-up" className="mt-12 max-w-3xl">
          <div
            onClick={() => triggerTap("policy")}
            className={cn(
              "space-y-5 rounded-xl border p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] touch-manipulation hover:border-gold/70 active:scale-[0.995] motion-reduce:transition-none sm:p-8",
              isTapped("policy")
                ? "border-gold bg-secondary/70 shadow-xs"
                : "border-border bg-secondary/40",
            )}
          >
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-widest text-gold-deep uppercase">
                Serving Greater Atlanta &amp; Beyond
              </p>
              <h2 className="font-serif text-2xl font-semibold text-primary sm:text-3xl">
                Extended Service Area Policy
              </h2>
              <p className="leading-relaxed text-ink">
                Majestic Cleaning Services serves Atlanta, Georgia, and surrounding communities.
                Appointments outside our standard service area may be available upon request. Travel
                fees are based on one-way driving distance from our designated service base.
              </p>
            </div>

            <div className="overflow-x-auto rounded-lg border border-border bg-background">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-border bg-secondary/70 text-primary">
                    <th scope="col" className="px-4 py-3 font-semibold">
                      One-way driving distance
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Travel fee
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-ink">
                  {TRAVEL_FEES.map((row) => (
                    <tr key={row.distance} className="even:bg-secondary/30">
                      <td className="px-4 py-3 font-medium text-primary">{row.distance}</td>
                      <td className="px-4 py-3">{row.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              <p>
                Any applicable travel fee will be disclosed before the appointment is confirmed.
                Extended-area availability depends on scheduling and location.
              </p>
              <p>
                This travel surcharge is separate from the missed-appointment trip fee outlined in
                our{" "}
                <Link
                  to="/terms"
                  className="font-semibold text-primary underline underline-offset-2 hover:text-gold-deep"
                >
                  Service Terms &amp; Conditions
                </Link>
                .
              </p>
            </div>
          </div>
        </Reveal>
      </Section>
      <CtaBanner />
    </>
  );
}
