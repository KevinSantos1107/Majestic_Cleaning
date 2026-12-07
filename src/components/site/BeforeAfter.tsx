import { useEffect, useState } from "react";
import { ArrowLeftRight, ImageIcon } from "lucide-react";
import { ResponsiveImage } from "./ResponsiveImage";

/** Interactive Before & After comparison slider tailored for 3:4 portrait job photos. */
export function BeforeAfter({
  beforeSrc,
  afterSrc,
  label = "Carpet cleaning",
  beforeAlt,
  afterAlt,
}: {
  beforeSrc?: string | undefined;
  afterSrc?: string | undefined;
  label?: string;
  beforeAlt?: string | undefined;
  afterAlt?: string | undefined;
}) {
  const [pos, setPos] = useState(50);

  useEffect(() => {
    setPos(50);
  }, [beforeSrc, afterSrc, label]);

  if (!beforeSrc || !afterSrc) {
    return (
      <figure className="mx-auto w-full max-w-[290px] min-w-0 sm:max-w-[330px] lg:max-w-[360px]">
        <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-secondary/70 p-6 text-center sm:p-7">
          <span className="flex size-11 items-center justify-center rounded-full border border-gold/40 bg-background text-gold-deep shadow-2xs">
            <ImageIcon className="size-5" aria-hidden />
          </span>
          <p className="mt-3.5 font-serif text-base font-medium text-primary sm:text-lg">
            {label} Before &amp; After Pending
          </p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">
            A matching before-and-after photo pair for {label.toLowerCase()} is not yet available.
            Explore the service page for completed project photos.
          </p>
        </div>
        <figcaption className="px-2 pb-1 pt-2.5 text-center text-xs text-muted-foreground">
          {label} — before &amp; after comparison pending
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="mx-auto w-full max-w-[290px] min-w-0 sm:max-w-[330px] lg:max-w-[360px]">
      <div className="relative aspect-[3/4] w-full select-none overflow-hidden rounded-xl border border-border/70 bg-secondary">
        <ResponsiveImage
          src={afterSrc}
          alt={afterAlt ?? `${label} — after`}
          width={900}
          height={1200}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <ResponsiveImage
            src={beforeSrc}
            alt={beforeAlt ?? `${label} — before`}
            width={900}
            height={1200}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-center"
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
          className="absolute inset-0 size-full touch-pan-y cursor-ew-resize opacity-0"
        />
      </div>

      <figcaption className="px-2 pb-1 pt-2.5 text-center text-xs text-muted-foreground">
        {label} — drag to compare before and after
      </figcaption>
    </figure>
  );
}
