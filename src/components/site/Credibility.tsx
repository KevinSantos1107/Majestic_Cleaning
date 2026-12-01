import { Award, CalendarCheck, Gem, ShieldCheck, Wrench } from "lucide-react";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";
import { Reveal, type RevealVariant } from "./Reveal";

const icons = [CalendarCheck, ShieldCheck, Wrench, Gem, Award];
const variants: RevealVariant[] = ["slide-left", "fade-up", "scale-in", "fade-up", "slide-right"];

export function Credibility({ light }: { light?: boolean }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {company.credibility.map((c, i) => {
        const Icon = icons[i] ?? Award;
        const isLastOnTablet = i === company.credibility.length - 1;
        return (
          <li key={c} className={cn(isLastOnTablet && "sm:col-span-2 lg:col-span-1")}>
            <Reveal variant={variants[i] ?? "fade-up"} delay={i * 75} className="h-full">
              <div
                className={cn(
                  "group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border p-5 transition duration-300 hover:-translate-y-0.5 sm:p-6",
                  light
                    ? "border-primary-foreground/15 bg-navy-soft/50"
                    : "border-border bg-card shadow-xs hover:border-gold/70 hover:shadow-soft",
                )}
              >
                <span
                  className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-gold/80 via-gold to-transparent"
                  aria-hidden
                />
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "flex size-10 items-center justify-center rounded-full border",
                      light
                        ? "border-gold/40 bg-primary/50 text-gold"
                        : "border-gold/50 bg-secondary text-gold-deep",
                    )}
                  >
                    <Icon className="size-4.5" aria-hidden />
                  </span>
                  <span
                    className={cn(
                      "font-serif text-xs font-semibold tracking-widest",
                      light ? "text-gold/70" : "text-gold-deep/70",
                    )}
                  >
                    0{i + 1}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-5 text-sm font-semibold leading-snug sm:text-[0.95rem]",
                    light ? "text-primary-foreground" : "text-primary",
                  )}
                >
                  {c}
                </p>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
