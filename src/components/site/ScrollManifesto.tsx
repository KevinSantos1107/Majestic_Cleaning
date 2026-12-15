import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";

const MANIFESTO_WORDS =
  "We believe a truly spotless space is built through care, not shortcuts. Every room, carpet, and upholstery piece is treated with professional-grade precision and lasting attention to detail.".split(
    " ",
  );

export function ScrollManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      wordRefs.current.forEach((span) => {
        if (span) span.style.color = "rgb(255, 255, 255)";
      });
      return;
    }

    let rafId = 0;

    const updateWords = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * 0.88;
      const endY = vh * 0.3 - rect.height * 0.45;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      const progress = Math.max(0, Math.min(1, raw));

      const total = MANIFESTO_WORDS.length;
      const head = progress * (total + 3);

      for (let i = 0; i < total; i++) {
        const span = wordRefs.current[i];
        if (!span) continue;
        const t = Math.max(0, Math.min(1, (head - i) / 3));
        const alpha = (0.36 + 0.64 * t).toFixed(3);
        span.style.color = `rgba(255, 255, 255, ${alpha})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateWords);
      }
    };

    updateWords();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="mb-14 border-b border-primary-foreground/14 pb-14 sm:mb-20 sm:pb-20">
      <div className="flex items-center justify-between gap-4 border-b border-primary-foreground/12 pb-5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-primary-foreground/65 sm:text-xs">
        <span className="text-gold">Majestic Standard</span>
        <a
          href="#why-choose-majestic"
          className="inline-flex items-center gap-2 text-primary-foreground/85 transition-colors hover:text-gold"
        >
          <span>Our Standard</span>
          <span
            aria-hidden
            className="flex size-6 items-center justify-center rounded-full border border-gold/45 bg-gold/15 text-gold"
          >
            <ArrowDown className="size-3" />
          </span>
        </a>
        <span className="hidden text-gold/80 sm:inline">Atlanta, GA</span>
      </div>

      <div ref={containerRef} className="mx-auto max-w-4xl pt-12 sm:pt-16">
        <p className="font-serif text-[1.7rem] font-medium leading-[1.34] tracking-[-0.02em] text-primary-foreground sm:text-4xl lg:text-[2.65rem]">
          {MANIFESTO_WORDS.map((word, idx) => (
            <span key={`${word}-${idx}`}>
              <span
                ref={(node) => {
                  wordRefs.current[idx] = node;
                }}
                className="transition-colors duration-75"
              >
                {word}
              </span>
              {idx < MANIFESTO_WORDS.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        <p className="mt-8 text-base font-medium leading-relaxed text-primary-foreground/90 sm:mt-12 sm:text-xl">
          Six years of trusted cleaning across Greater Atlanta.{" "}
          <span className="text-gold">Now offering carpet, upholstery &amp; commercial care.</span>
        </p>
      </div>
    </div>
  );
}
