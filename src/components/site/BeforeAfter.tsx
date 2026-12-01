import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import before from "@/assets/sample-carpet-before.jpg";
import after from "@/assets/sample-carpet-after.jpg";

/** Uses illustrative sample images until the client sends real job photos. */
export function BeforeAfter({
  beforeSrc = before,
  afterSrc = after,
  label = "Carpet cleaning",
  sample = true,
}: {
  beforeSrc?: string;
  afterSrc?: string;
  label?: string;
  sample?: boolean;
}) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="rounded-2xl border border-border bg-card p-2.5 shadow-soft sm:p-3">
      <div className="relative aspect-[3/2] w-full select-none overflow-hidden rounded-xl border border-border/60">
        <img
          src={afterSrc}
          alt={`${label} — after`}
          width={1200}
          height={800}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img
            src={beforeSrc}
            alt={`${label} — before`}
            width={1200}
            height={800}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-widest text-primary-foreground backdrop-blur-xs">
          Before
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-[0.68rem] font-bold uppercase tracking-widest text-primary shadow-xs">
          After
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-background shadow-[0_0_12px_rgba(16,29,53,0.45)]"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-primary text-gold shadow-soft">
            <ArrowLeftRight className="size-4" aria-hidden />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare before and after"
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-3 text-xs text-muted-foreground">
        <span>
          {sample
            ? "Illustrative sample images — not photos of Majestic's work. Real photos coming soon."
            : `${label} comparison`}
        </span>
        <span className="font-medium text-gold-deep">Drag slider or use arrow keys</span>
      </figcaption>
    </figure>
  );
}
