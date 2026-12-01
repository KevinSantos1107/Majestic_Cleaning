import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services, type Service } from "@/data/services";
import { cn } from "@/lib/utils";
import { Reveal, type RevealVariant } from "./Reveal";
import { ServiceIcon } from "./ServiceIcon";

const cardVariants: RevealVariant[] = [
  "slide-left",
  "slide-right",
  "fade-up",
  "scale-in",
  "fade-up",
  "slide-left",
  "slide-right",
];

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
          <Reveal
            variant={cardVariants[idx % cardVariants.length] ?? "fade-up"}
            delay={(idx % 3) * 85}
            className="h-full"
          >
            <Link
              to={`/services/${s.slug}`}
              className={cn(
                "group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-primary/15 bg-primary p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold sm:p-7",
                isFullSet && idx <= 1
                  ? "min-h-[300px] sm:min-h-[340px]"
                  : "min-h-[270px] sm:min-h-[310px]",
              )}
            >
              <img
                src={s.image}
                alt=""
                loading="lazy"
                width={800}
                height={600}
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-linear-to-t from-primary via-primary/80 to-primary/25 transition-opacity duration-300 group-hover:from-primary/95"
                aria-hidden
              />

              <div className="relative flex items-start justify-between gap-3">
                <span className="flex size-11 items-center justify-center rounded-full border border-gold/60 bg-primary/75 text-gold backdrop-blur-xs">
                  <ServiceIcon icon={s.icon} className="size-5" />
                </span>
                {s.isNew && (
                  <span className="rounded-full border border-gold/80 bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-primary shadow-xs">
                    Now Offering
                  </span>
                )}
              </div>

              <div className="relative mt-14 sm:mt-16">
                <h3 className="text-xl font-semibold text-primary-foreground sm:text-2xl">
                  {s.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/85">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                  Learn more{" "}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
