import { useEffect, useRef, useState } from "react";
import { Award, CalendarCheck, Gem, ShieldCheck, Wrench } from "lucide-react";
import { company } from "@/data/company";
import { useTactileTap } from "@/lib/use-tactile-tap";
import { cn } from "@/lib/utils";
import { CrownMotif } from "./CrownMotif";
import { Reveal } from "./Reveal";

const icons = [CalendarCheck, ShieldCheck, Wrench, Gem, Award];

export function Credibility({ light }: { light?: boolean }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [yearsDisplay, setYearsDisplay] = useState<number>(company.yearsExperience);
  const hasCountedRef = useRef(false);
  const { triggerTap, isTapped } = useTactileTap();

  useEffect(() => {
    const el = panelRef.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setYearsDisplay(company.yearsExperience);
      return;
    }

    let rafId = 0;

    const startCount = () => {
      if (hasCountedRef.current) return;
      hasCountedRef.current = true;
      const target = company.yearsExperience;
      const duration = 950;
      const start = performance.now();
      setYearsDisplay(0);

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setYearsDisplay(Math.round(target * eased));
        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
      startCount();
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startCount();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <Reveal variant="fade-up">
      <div
        ref={panelRef}
        className={cn(
          "rounded-2xl border p-3.5 sm:p-6",
          light
            ? "border-primary-foreground/18 bg-navy-soft/35"
            : "border-border/90 bg-card shadow-[0_18px_45px_-28px_rgba(16,29,53,0.16)]",
        )}
      >
        <div className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          <div
            className={cn(
              "majestic-animated-gradient relative flex min-w-0 flex-col justify-between overflow-hidden rounded-xl p-6 sm:p-8 md:flex-row md:items-center md:gap-8 lg:col-span-4 lg:flex-col lg:items-stretch lg:gap-0",
              light
                ? "border border-gold/30 text-primary-foreground"
                : "text-primary-foreground shadow-soft",
            )}
          >
            {/* Subtle frosted glass editorial icon tiles */}
            <div
              aria-hidden
              className="pointer-events-none absolute right-4 top-4 flex size-13 items-center justify-center rounded-xl border border-gold/25 bg-white/8 text-gold/85 backdrop-blur-md"
            >
              <CrownMotif className="size-5" />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-16 right-5 hidden size-11 items-center justify-center rounded-xl border border-primary-foreground/15 bg-white/6 backdrop-blur-md xl:flex"
            >
              <div className="grid grid-cols-2 gap-1.5">
                <span className="size-1.5 rounded-full bg-gold/80" />
                <span className="size-1.5 rounded-full bg-gold/80" />
                <span className="size-1.5 rounded-full bg-gold/80" />
                <span className="size-1.5 rounded-full bg-gold/80" />
              </div>
            </div>

            <div className="relative pr-12 sm:pr-14 md:pr-0 lg:pr-14">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                <CrownMotif className="size-4" />
                Our Foundation
              </span>
              <p className="mt-4 font-serif text-4xl font-medium leading-none tabular-nums text-gold sm:text-5xl xl:text-[3.5rem]">
                {yearsDisplay}+ Years
              </p>
              <p className="mt-2 font-serif text-xl text-primary-foreground">
                Serving Greater Atlanta
              </p>
            </div>
            <p className="relative mt-6 border-t border-primary-foreground/15 pt-4 text-sm leading-relaxed text-primary-foreground/80 md:mt-0 md:max-w-xs md:border-t-0 md:border-l md:pl-6 md:pt-0 md:pr-14 lg:mt-6 lg:max-w-none lg:border-t lg:border-l-0 lg:pl-0 lg:pr-0 lg:pt-4">
              Consistent residential and commercial care built on reliability, detail, and direct
              SMS communication.
            </p>
          </div>

          <ul className="grid min-w-0 gap-3.5 sm:grid-cols-2 lg:col-span-8">
            {company.credibility.map((c, i) => {
              const Icon = icons[i] ?? Award;
              const isLast = i === company.credibility.length - 1;
              const tapped = isTapped(i);
              return (
                <li key={c} className={cn(isLast && "sm:col-span-2")}>
                  <div
                    onClick={() => triggerTap(i)}
                    className={cn(
                      "group flex h-full w-full touch-manipulation items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
                      light
                        ? tapped
                          ? "-translate-y-0.5 border-gold bg-navy-soft/85 text-primary-foreground shadow-[0_10px_28px_-14px_rgba(216,191,143,0.32)]"
                          : "border-primary-foreground/15 bg-navy-soft/50 text-primary-foreground hover:border-gold/50"
                        : tapped
                          ? "-translate-y-0.5 border-gold bg-card text-primary shadow-[0_12px_28px_-14px_rgba(16,29,53,0.18)]"
                          : "border-border bg-secondary/50 text-primary hover:border-gold/70 hover:bg-card hover:shadow-xs",
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300",
                          light
                            ? tapped
                              ? "scale-105 -rotate-3 bg-gold text-primary"
                              : "bg-primary/60 text-gold group-hover:scale-105 group-hover:bg-gold group-hover:text-primary"
                            : tapped
                              ? "scale-105 -rotate-3 bg-primary text-gold"
                              : "bg-card text-gold-deep shadow-xs group-hover:scale-105 group-hover:bg-primary group-hover:text-gold",
                        )}
                      >
                        <Icon className="size-4.5" aria-hidden />
                      </span>
                      <p className="text-sm font-semibold leading-snug sm:text-[0.95rem]">{c}</p>
                    </div>
                    <span
                      aria-hidden
                      className={cn(
                        "text-[0.68rem] font-semibold tabular-nums tracking-widest transition-colors",
                        light
                          ? tapped
                            ? "text-gold"
                            : "text-primary-foreground/40 group-hover:text-gold"
                          : tapped
                            ? "text-gold-deep"
                            : "text-muted-foreground/60 group-hover:text-gold-deep",
                      )}
                    >
                      0{i + 1}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}
