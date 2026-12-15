import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getBeforeAfterServices, SERVICE_SHORT_LABELS } from "@/data/services";
import { BeforeAfter } from "./BeforeAfter";
import { ServicePillBar } from "./ServicePillBar";

const BEFORE_AFTER_SERVICES = getBeforeAfterServices();

const PILL_ITEMS = BEFORE_AFTER_SERVICES.map((s) => ({
  id: s.slug,
  label: SERVICE_SHORT_LABELS[s.slug] ?? s.name,
}));

export function HomeBeforeAfter() {
  const [activeSlug, setActiveSlug] = useState(BEFORE_AFTER_SERVICES[0]?.slug ?? "carpet-cleaning");
  const activeIndex = Math.max(
    0,
    BEFORE_AFTER_SERVICES.findIndex((s) => s.slug === activeSlug),
  );
  const active = BEFORE_AFTER_SERVICES[activeIndex] ?? BEFORE_AFTER_SERVICES[0];
  if (!active) return null;

  return (
    <div className="w-full min-w-0 space-y-3">
      <ServicePillBar
        items={PILL_ITEMS}
        activeId={active.slug}
        onSelect={setActiveSlug}
        ariaLabel="Select service before and after"
      />

      <BeforeAfter
        label={active.name}
        beforeSrc={active.beforeImage}
        afterSrc={active.afterImage}
        beforeAlt={active.beforeAlt}
        afterAlt={active.afterAlt}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 px-1 pt-2.5 text-xs">
        <span className="min-w-0 font-medium text-ink">
          <span className="mr-1.5 tabular-nums text-gold-deep">
            {String(activeIndex + 1).padStart(2, "0")}/
            {String(BEFORE_AFTER_SERVICES.length).padStart(2, "0")}
          </span>
          {active.name}
        </span>
        <Link
          to={`/services/${active.slug}`}
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary transition-colors hover:text-gold-deep"
        >
          <span>View service</span>
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
