import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type RevealVariant = "fade-up" | "slide-left" | "slide-right" | "scale-in" | "fade";

const hiddenTransform: Record<RevealVariant, string> = {
  "fade-up": "opacity-0 translate-y-3",
  "slide-left": "opacity-0 translate-y-3",
  "slide-right": "opacity-0 translate-y-3",
  "scale-in": "opacity-0 translate-y-2",
  fade: "opacity-0",
};

export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  className,
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Start visible during SSR / tests without IntersectionObserver; animate smoothly in browser.
  const [state, setState] = useState<"idle" | "hidden" | "visible">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setState("visible");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setState("visible");
      return;
    }

    setState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
        state === "hidden"
          ? hiddenTransform[variant]
          : "opacity-100 translate-x-0 translate-y-0 scale-100",
        className,
      )}
    >
      {children}
    </div>
  );
}
