import { Award, CalendarCheck, Gem, ShieldCheck, Wrench } from "lucide-react";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";
import { CrownMotif } from "./CrownMotif";
import { Reveal } from "./Reveal";

const icons = [CalendarCheck, ShieldCheck, Wrench, Gem, Award];

export function Credibility({ light }: { light?: boolean }) {
  return (
    <Reveal variant="fade-up">
      <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        <div
          className={cn(
            "relative flex flex-col justify-between overflow-hidden rounded-2xl p-7 sm:p-8 lg:col-span-4",
            light
              ? "border border-gold/30 bg-navy-soft/80 text-primary-foreground"
              : "bg-primary text-primary-foreground shadow-soft",
          )}
        >
          <CrownMotif className="pointer-events-none absolute -bottom-4 -right-4 size-32 text-gold/10" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <CrownMotif className="size-4" />
              Our Foundation
            </span>
            <p className="mt-4 font-serif text-5xl font-medium leading-none text-gold sm:text-6xl">
              {company.yearsExperience}+ Years
            </p>
            <p className="mt-2 font-serif text-xl text-primary-foreground">
              Serving Greater Atlanta
            </p>
          </div>
          <p className="relative mt-6 border-t border-primary-foreground/15 pt-4 text-sm leading-relaxed text-primary-foreground/80">
            Consistent residential and commercial care built on reliability, detail, and direct SMS
            communication.
          </p>
        </div>

        <ul className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
          {company.credibility.map((c, i) => {
            const Icon = icons[i] ?? Award;
            const isLast = i === company.credibility.length - 1;
            return (
              <li key={c} className={cn(isLast && "sm:col-span-2")}>
                <div
                  className={cn(
                    "flex h-full items-center gap-4 rounded-xl border px-5 py-4 transition-colors duration-200",
                    light
                      ? "border-primary-foreground/15 bg-navy-soft/50 text-primary-foreground hover:border-gold/50"
                      : "border-border bg-secondary/50 text-primary hover:border-gold/70 hover:bg-card",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-lg",
                      light ? "bg-primary/60 text-gold" : "bg-card text-gold-deep shadow-xs",
                    )}
                  >
                    <Icon className="size-4.5" aria-hidden />
                  </span>
                  <p className="text-sm font-semibold leading-snug sm:text-[0.95rem]">{c}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
}
