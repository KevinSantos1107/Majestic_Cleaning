import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { activeAreas, SERVICE_AREAS_STATEMENT, serviceRegions } from "@/data/service-areas";
import { SeoHead } from "@/lib/seo";
import { breadcrumbNode, schemaGraph, webPageNode } from "@/lib/structured-data";
import { useTactileTap } from "@/lib/use-tactile-tap";
import { cn } from "@/lib/utils";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Heading, Section } from "@/components/site/Section";
import { SmsButton } from "@/components/site/SmsButton";

const TRAVEL_FEES = [
  { distance: "Up to 30 miles", fee: "No additional fee" },
  { distance: "Over 30 to 40 miles", fee: "$25" },
  { distance: "Over 40 to 50 miles", fee: "$40" },
  { distance: "Over 50 miles", fee: "Custom estimate; subject to availability" },
] as const;

export function AreasPage() {
  const crumbs = [{ label: "Areas We Serve" }];
  const totalCities = activeAreas().length;
  const { triggerTap, isTapped } = useTactileTap();

  return (
    <>
      <SeoHead
        title="Areas We Serve | Majestic Cleaning Services Atlanta"
        description={`Majestic Cleaning Services proudly serves ${totalCities} cities across Greater Atlanta and surrounding communities. View all regions and our 30-mile travel fee policy.`}
        path="/areas-we-serve"
        schemas={[
          schemaGraph(
            webPageNode({
              path: "/areas-we-serve",
              name: "Areas We Serve | Majestic Cleaning Services Atlanta",
              description: `Majestic Cleaning Services proudly serves ${totalCities} cities across Greater Atlanta and surrounding communities. View all regions and our 30-mile travel fee policy.`,
            }),
            breadcrumbNode(crumbs, "/areas-we-serve"),
          ),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Greater Atlanta Coverage"
        title="Areas We Serve"
        intro={SERVICE_AREAS_STATEMENT}
      >
        <SmsButton location="areas_hero" />
      </PageHero>

      <Section>
        <Reveal variant="fade-up">
          <Heading
            eyebrow={`${totalCities} Communities · 5 Regions`}
            eyebrowMotif="plain"
            title="Cities & Communities We Serve"
            intro="Select your region below or text us your ZIP code to confirm scheduling availability for your home or business."
          />
        </Reveal>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {serviceRegions.map((region, idx) => {
            const activeCities = region.areas.filter((a) => a.active);
            const tapped = isTapped(`region-${region.id}`);
            const isSecondRowDesktop = idx >= 3;
            const isLastOddTablet = idx === serviceRegions.length - 1;

            return (
              <li
                key={region.id}
                className={cn(
                  "min-w-0",
                  isSecondRowDesktop ? "lg:col-span-3" : "lg:col-span-2",
                  isLastOddTablet && "sm:col-span-2 lg:col-span-3",
                )}
              >
                <Reveal
                  variant={idx % 2 === 0 ? "slide-left" : "slide-right"}
                  delay={(idx % 3) * 60}
                  className="h-full"
                >
                  <div
                    onClick={() => triggerTap(`region-${region.id}`)}
                    className={cn(
                      "flex h-full touch-manipulation flex-col rounded-2xl border bg-card p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-gold hover:shadow-soft active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:p-6",
                      tapped
                        ? "-translate-y-0.5 border-gold shadow-soft"
                        : "border-border/90 shadow-xs",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3 border-b border-border/70 pb-3.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-secondary text-gold-deep">
                          <MapPin className="size-4" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-serif text-xl font-semibold text-primary">
                            {region.name}
                          </h3>
                          <p className="text-xs font-medium text-muted-foreground">
                            {activeCities.length} communities served
                          </p>
                        </div>
                      </div>
                    </div>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {activeCities.map((city) => (
                        <li
                          key={city.slug}
                          className={cn(
                            "rounded-full border px-3 py-1 text-xs font-medium sm:text-[0.8125rem]",
                            city.featured
                              ? "border-gold/55 bg-secondary font-semibold text-primary"
                              : "border-border/80 bg-secondary/45 text-ink",
                          )}
                        >
                          {city.name}
                        </li>
                      ))}
                    </ul>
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
                {SERVICE_AREAS_STATEMENT} Travel fees are calculated using one-way driving distance
                from our designated service base.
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
