import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Majestic Cleaning Services — Home">
      <img
        src="/images/majestic-logo.png"
        alt=""
        width={44}
        height={44}
        className="size-11 shrink-0 rounded-full bg-background object-contain p-0.5 shadow-xs"
      />
      <span className="leading-tight">
        <span
          className={cn(
            "block font-serif text-lg font-semibold",
            light ? "text-primary-foreground" : "text-primary",
          )}
        >
          Majestic
        </span>
        <span
          className={cn(
            "block text-[0.65rem] font-semibold uppercase tracking-[0.2em]",
            light ? "text-gold" : "text-gold-deep",
          )}
        >
          Cleaning Services
        </span>
      </span>
    </Link>
  );
}
