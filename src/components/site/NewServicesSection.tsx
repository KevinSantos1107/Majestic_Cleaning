import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { CrownMotif } from "./CrownMotif";
import { Reveal } from "./Reveal";
import { ServiceIcon } from "./ServiceIcon";

export function NewServicesSection() {
  const newServices = services.filter((s) => s.isNew);
  if (newServices.length === 0) return null;

  return (
    <section
      id="now-offering"
      aria-labelledby="new-services-heading"
      className="relative border-y border-gold/30 bg-secondary py-8 max-md:scroll-mt-18 sm:py-11"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-linear-to-r from-transparent via-gold to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal variant="fade-up">
          <div className="rounded-2xl border border-gold/40 bg-card/90 p-5 shadow-[0_14px_34px_-24px_rgba(16,29,53,0.18)] sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-secondary px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                  <CrownMotif className="size-3 text-gold-deep" />
                  <span>New Services</span>
                </div>
                <h2
                  id="new-services-heading"
                  className="mt-3 font-serif text-xl font-semibold leading-snug text-primary sm:text-2xl lg:text-[1.75rem]"
                >
                  {company.expansionTitle}
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink">
                  {company.expansionText}
                </p>
              </div>

              <Link
                to="/services"
                className="inline-flex shrink-0 items-center gap-1.5 self-start text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep transition-colors hover:text-primary sm:self-auto"
              >
                <span>All {services.length} Services</span>
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-3 sm:gap-3.5 lg:gap-4">
              {newServices.map((s, idx) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="group relative flex h-full touch-manipulation items-center justify-between gap-3.5 overflow-hidden rounded-xl border border-gold/35 bg-secondary/55 p-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-gold hover:bg-background hover:shadow-[0_14px_28px_-18px_rgba(16,29,53,0.22)] active:scale-[0.985] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:grid sm:grid-cols-[1fr_auto] sm:items-start sm:gap-x-3 sm:gap-y-3 sm:p-4 lg:flex lg:items-center lg:justify-between lg:gap-3.5"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-gold/45 bg-primary text-gold shadow-2xs transition-transform duration-300 group-hover:scale-105 group-hover:border-gold">
                      <ServiceIcon icon={s.icon} className="size-4.5" />
                    </span>

                    <div className="min-w-0 flex-1 sm:col-span-2 sm:row-start-2 lg:col-span-1 lg:row-start-auto">
                      <span className="block text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                        0{idx + 1} · Now Offering
                      </span>
                      <span className="mt-0.5 block font-serif text-base font-semibold leading-snug text-primary">
                        {s.name}
                      </span>
                    </div>

                    <span
                      aria-hidden
                      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-background text-primary transition-all duration-300 group-hover:-rotate-45 group-hover:border-gold group-hover:bg-gold sm:col-start-2 sm:row-start-1 lg:col-start-auto lg:row-start-auto"
                    >
                      <ArrowRight className="size-3.5" />
                    </span>

                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
