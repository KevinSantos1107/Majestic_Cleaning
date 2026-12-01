import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services, type Service } from "@/data/services";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { ResponsiveImage } from "./ResponsiveImage";
import { ServiceIcon } from "./ServiceIcon";

function getGridSpan(total: number, index: number): string {
  if (total !== 7) return "";
  if (index <= 1) return "lg:col-span-6";
  if (index <= 4) return "lg:col-span-4";
  if (index === 6) return "sm:col-span-2 lg:col-span-6";
  return "lg:col-span-6";
}

export function ServiceCards({ items = services }: { items?: Service[] }) {
  const isFullSet = items.length === 7;
  return (
    <ul
      className={cn("grid gap-5 sm:grid-cols-2", isFullSet ? "lg:grid-cols-12" : "lg:grid-cols-3")}
    >
      {items.map((s, idx) => (
        <li key={s.slug} className={getGridSpan(items.length, idx)}>
          <Reveal variant="fade-up" delay={(idx % 3) * 60} className="h-full">
            <Link
              to={`/services/${s.slug}`}
              className={cn(
                "group relative flex h-full touch-manipulation flex-col justify-between overflow-hidden rounded-xl border border-primary/15 bg-primary p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold active:scale-[0.98] active:border-gold motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:p-7",
                isFullSet && idx <= 1
                  ? "min-h-[300px] sm:min-h-[340px]"
                  : "min-h-[270px] sm:min-h-[310px]",
              )}
            >
              <ResponsiveImage
                src={s.image}
                alt=""
                loading="lazy"
                decoding="async"
                width={1200}
                height={896}
                className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] group-active:scale-[1.06] motion-reduce:group-hover:scale-100 motion-reduce:group-active:scale-100"
              />
              <div
                className="absolute inset-0 bg-linear-to-t from-primary via-primary/80 to-primary/25 transition-opacity duration-300 group-hover:from-primary/95 group-active:from-primary/95"
                aria-hidden
              />

              <div className="relative flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-11 items-center justify-center rounded-full border border-gold/60 bg-primary/75 text-gold backdrop-blur-md">
                    <ServiceIcon icon={s.icon} className="size-5" />
                  </span>
                  <span className="rounded-full border border-primary-foreground/18 bg-primary/55 px-2.5 py-1 text-[0.65rem] font-semibold tabular-nums tracking-widest text-primary-foreground/75 backdrop-blur-md">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {s.isNew && (
                    <span className="rounded-full border border-gold/80 bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-primary shadow-xs">
                      Now Offering
                    </span>
                  )}
                  <span
                    aria-hidden
                    className="flex size-9 items-center justify-center rounded-full border border-primary-foreground/25 bg-primary/55 text-gold backdrop-blur-md transition-all duration-300 group-hover:-rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-primary group-active:-rotate-45 group-active:border-gold group-active:bg-gold group-active:text-primary"
                  >
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </div>

              <div className="relative mt-14 sm:mt-16">
                <h3 className="text-xl font-semibold text-primary-foreground sm:text-2xl">
                  {s.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/85">{s.short}</p>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                    Learn more
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </div>
                <div
                  aria-hidden
                  className="mt-3.5 h-0.5 w-full overflow-hidden rounded-full bg-primary-foreground/18"
                >
                  <div className="h-full w-1/4 rounded-full bg-gold transition-all duration-500 ease-out group-hover:w-full group-active:w-full" />
                </div>
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
