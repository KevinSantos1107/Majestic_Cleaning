import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CrownMotif } from "./CrownMotif";

export function Section({
  children,
  className,
  tone = "white",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "white" | "off" | "navy";
  id?: string;
}) {
  const bg = {
    white: "bg-background",
    off: "bg-secondary",
    navy: "bg-primary text-primary-foreground",
  }[tone];
  return (
    <section id={id} className={cn(bg, "py-16 sm:py-24", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function Eyebrow({
  children,
  light,
  motif = "line",
  className,
}: {
  children: ReactNode;
  light?: boolean | undefined;
  motif?: "line" | "crown" | "plain" | undefined;
  className?: string | undefined;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em]",
        light ? "text-gold" : "text-gold-deep",
        className,
      )}
    >
      {motif === "crown" && <CrownMotif className="size-4 text-gold" />}
      {motif === "line" && <span className="h-px w-8 bg-gold" aria-hidden />}
      {children}
    </p>
  );
}

export function Heading({
  eyebrow,
  eyebrowMotif,
  title,
  intro,
  light,
  center,
}: {
  eyebrow?: string;
  eyebrowMotif?: "line" | "crown" | "plain" | undefined;
  title: string;
  intro?: string;
  light?: boolean | undefined;
  center?: boolean;
}) {
  return (
    <div
      className={cn("max-w-2xl", center && "mx-auto text-center [&>p:first-child]:justify-center")}
    >
      {eyebrow && (
        <Eyebrow light={light} motif={eyebrowMotif}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        className={cn(
          "mt-4 text-3xl font-semibold sm:text-4xl",
          light && "text-primary-foreground",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            light ? "text-primary-foreground/80" : "text-ink",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function PendingNote({ children }: { children: ReactNode }) {
  return (
    <p
      className="rounded-md border border-dashed border-gold-deep/50 bg-gold/10 px-4 py-3 text-sm text-ink"
      role="note"
    >
      {children}
    </p>
  );
}
